import { Button, Card, Col, Collapse, Divider, Empty, Modal, Progress, Row, Space, Table, Tag } from 'antd';
import { useModel } from 'umi';
import { useEffect, useState } from 'react';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import SubjectForm from './SubjectForm';
import StudySessionForm from './StudySessionForm';
import GoalForm from './GoalForm';
import styles from './style.less';

const LearningTracker: React.FC = () => {
	const {
		subjects,
		studySessions,
		monthlyGoals,
		initData,
		deleteSubject,
		deleteStudySession,
		deleteMonthlyGoal,
		getSubjectProgress,
	} = useModel('learningtracker');

	const [subjectFormVisible, setSubjectFormVisible] = useState(false);
	const [studyFormVisible, setStudyFormVisible] = useState(false);
	const [goalFormVisible, setGoalFormVisible] = useState(false);
	const [selectedSubjectId, setSelectedSubjectId] = useState<string>('');
	const [editSubjectId, setEditSubjectId] = useState<string>('');
	const [editSessionId, setEditSessionId] = useState<string>('');
	const [refresh, setRefresh] = useState(0);

	useEffect(() => {
		initData();
	}, []);

	const currentDate = new Date();
	const currentMonth = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}`;

	const handleDeleteSubject = (id: string) => {
		Modal.confirm({
			title: 'Xóa Môn Học',
			content: 'Bạn chắc chắn muốn xóa môn học này và tất cả dữ liệu liên quan?',
			onOk() {
				deleteSubject(id);
				setRefresh(refresh + 1);
			},
		});
	};

	const handleDeleteSession = (id: string) => {
		Modal.confirm({
			title: 'Xóa Lịch Học',
			content: 'Bạn chắc chắn muốn xóa lịch học này?',
			onOk() {
				deleteStudySession(id);
				setRefresh(refresh + 1);
			},
		});
	};

	const handleDeleteGoal = (id: string) => {
		Modal.confirm({
			title: 'Xóa Mục Tiêu',
			content: 'Bạn chắc chắn muốn xóa mục tiêu này?',
			onOk() {
				deleteMonthlyGoal(id);
				setRefresh(refresh + 1);
			},
		});
	};

	const subjectItems = subjects.map((subject) => {
		const progress = getSubjectProgress(subject.id, currentMonth);
		const progressPercent =
			progress.targetHours > 0 ? Math.min(100, (progress.actualHours / progress.targetHours) * 100) : 0;

		return {
			key: subject.id,
			label: (
				<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
					<span>{subject.name}</span>
					<Tag color={progress.isCompleted ? 'green' : 'default'}>
						{progress.actualHours.toFixed(1)} / {progress.targetHours} giờ
					</Tag>
				</div>
			),
			children: (
				<div>
					<div style={{ marginBottom: 20 }}>
						<h4>Tiến Độ Tháng {currentMonth}</h4>
						<Progress
							type='circle'
							percent={Math.round(progressPercent)}
							format={(percent) => `${percent}%`}
							success={{ percent: progress.isCompleted ? 100 : 0 }}
						/>
					</div>

					<Divider />

					<div style={{ marginBottom: 20 }}>
						<div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
							<h4>Lịch Học</h4>
							<Button
								type='primary'
								size='small'
								icon={<PlusOutlined />}
								onClick={() => {
									setSelectedSubjectId(subject.id);
									setEditSessionId('');
									setStudyFormVisible(true);
								}}
							>
								Thêm
							</Button>
						</div>

						{progress.sessions.length === 0 ? (
							<Empty description='Chưa có lịch học' />
						) : (
							<Table
								dataSource={progress.sessions}
								columns={[
									{
										title: 'Ngày',
										dataIndex: 'date',
										key: 'date',
										render: (text) => new Date(text).toLocaleDateString('vi-VN'),
									},
									{
										title: 'Giờ',
										dataIndex: 'time',
										key: 'time',
									},
									{
										title: 'Thời Lượng',
										dataIndex: 'duration',
										key: 'duration',
										render: (duration) => `${duration} phút`,
									},
									{
										title: 'Nội Dung',
										dataIndex: 'content',
										key: 'content',
										ellipsis: true,
									},
									{
										title: 'Hành Động',
										key: 'action',
										render: (_, record: any) => (
											<Space>
												<Button
													type='link'
													size='small'
													icon={<EditOutlined />}
													onClick={() => {
														setSelectedSubjectId(subject.id);
														setEditSessionId(record.id);
														setStudyFormVisible(true);
													}}
												/>
												<Button
													type='link'
													danger
													size='small'
													icon={<DeleteOutlined />}
													onClick={() => handleDeleteSession(record.id)}
												/>
											</Space>
										),
									},
								]}
								pagination={false}
								rowKey='id'
								size='small'
							/>
						)}
					</div>
				</div>
			),
			extra: (
				<Space onClick={(e) => e.stopPropagation()}>
					<Button
						type='link'
						size='small'
						icon={<EditOutlined />}
						onClick={() => {
							setEditSubjectId(subject.id);
							setSubjectFormVisible(true);
						}}
					/>
					<Button
						type='link'
						danger
						size='small'
						icon={<DeleteOutlined />}
						onClick={() => handleDeleteSubject(subject.id)}
					/>
				</Space>
			),
		};
	});

	return (
		<div className={styles.container}>
			<Card>
				<div style={{ marginBottom: 30 }}>
					<h1>Quản Lý Tiến Độ Học Tập</h1>
					<p style={{ color: '#666' }}>Theo dõi và quản lý tiến độ học tập, đặt mục tiêu hàng tháng</p>
				</div>

				<Row gutter={[16, 16]} style={{ marginBottom: 30 }}>
					<Col xs={24} sm={12} md={6}>
						<Button
							type='primary'
							size='large'
							block
							onClick={() => {
								setEditSubjectId('');
								setSubjectFormVisible(true);
							}}
						>
							<PlusOutlined /> Thêm Môn Học
						</Button>
					</Col>
					<Col xs={24} sm={12} md={6}>
						<Button
							type='default'
							size='large'
							block
							onClick={() => {
								setSelectedSubjectId('');
								setGoalFormVisible(true);
							}}
						>
							<PlusOutlined /> Thiết Lập Mục Tiêu
						</Button>
					</Col>
				</Row>

				{subjects.length === 0 ? (
					<Empty description='Chưa có môn học nào. Hãy thêm môn học mới!' />
				) : (
					<Collapse items={subjectItems} />
				)}
			</Card>

			<SubjectForm
				visible={subjectFormVisible}
				onCancel={() => {
					setEditSubjectId('');
					setSubjectFormVisible(false);
				}}
				isEdit={!!editSubjectId}
				editId={editSubjectId}
				initialValue={editSubjectId ? subjects.find((s) => s.id === editSubjectId)?.name : ''}
				onSuccess={() => setRefresh(refresh + 1)}
			/>

			<StudySessionForm
				visible={studyFormVisible}
				onCancel={() => {
					setEditSessionId('');
					setStudyFormVisible(false);
				}}
				subjectId={selectedSubjectId}
				isEdit={!!editSessionId}
				editId={editSessionId}
				initialValue={editSessionId ? studySessions.find((s) => s.id === editSessionId) : undefined}
				onSuccess={() => setRefresh(refresh + 1)}
			/>

			<GoalForm
				visible={goalFormVisible}
				onCancel={() => setGoalFormVisible(false)}
				subjectId={selectedSubjectId}
				subjects={subjects}
				onSuccess={() => setRefresh(refresh + 1)}
			/>
		</div>
	);
};

export default LearningTracker;
