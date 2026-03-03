import { Button, Form, Input, DatePicker, InputNumber, Modal } from 'antd';
import { useModel } from 'umi';

interface StudySessionFormProps {
	visible: boolean;
	onCancel: () => void;
	subjectId: string;
	isEdit?: boolean;
	editId?: string;
	initialValue?: any;
	onSuccess: () => void;
}

const StudySessionForm: React.FC<StudySessionFormProps> = ({
	visible,
	onCancel,
	subjectId,
	isEdit,
	editId,
	initialValue,
	onSuccess,
}) => {
	const [form] = Form.useForm();
	const { addStudySession, updateStudySession } = useModel('learningtracker');

	const handleSubmit = (values: any) => {
		const data = {
			subjectId,
			date: values.date.format('YYYY-MM-DD'),
			time: values.time || '00:00',
			duration: values.duration || 0,
			content: values.content || '',
			notes: values.notes || '',
		};

		if (isEdit && editId) {
			updateStudySession(editId, {
				date: data.date,
				time: data.time,
				duration: data.duration,
				content: data.content,
				notes: data.notes,
				subjectId: '',
			});
		} else {
			addStudySession(subjectId, data);
		}

		form.resetFields();
		onSuccess();
		onCancel();
	};

	const initialFormValue = initialValue ? {
		date: null,
		time: initialValue.time || '00:00',
		duration: initialValue.duration || 0,
		content: initialValue.content || '',
		notes: initialValue.notes || '',
	} : {
		time: '00:00',
		duration: 0,
		content: '',
		notes: '',
	};

	return (
		<Modal
			title={isEdit ? 'Sửa Lịch Học' : 'Thêm Lịch Học'}
			visible={visible}
			onCancel={() => {
				form.resetFields();
				onCancel();
			}}
			footer={null}
		>
			<Form
				form={form}
				layout="vertical"
				onFinish={handleSubmit}
				initialValues={initialFormValue}
			>
				<Form.Item
					name="date"
					label="Ngày Học"
					rules={[{ required: true, message: 'Vui lòng chọn ngày' }]}
				>
					<DatePicker style={{ width: '100%' }} />
				</Form.Item>
				<Form.Item
					name="time"
					label="Giờ"
					rules={[{ required: true, message: 'Vui lòng nhập giờ học' }]}
				>
					<Input placeholder="HH:mm" />
				</Form.Item>
				<Form.Item
					name="duration"
					label="Thời Lượng (phút)"
					rules={[{ required: true, message: 'Vui lòng nhập thời lượng' }]}
				>
					<InputNumber min={0} placeholder="60" />
				</Form.Item>
				<Form.Item
					name="content"
					label="Nội Dung Đã Học"
				>
					<Input.TextArea placeholder="Nội dung bạn đã học..." />
				</Form.Item>
				<Form.Item
					name="notes"
					label="Ghi Chú"
				>
					<Input.TextArea placeholder="Ghi chú thêm..." />
				</Form.Item>
				<Form.Item>
					<Button type="primary" htmlType="submit" block>
						{isEdit ? 'Cập nhật' : 'Thêm'}
					</Button>
				</Form.Item>
			</Form>
		</Modal>
	);
};

export default StudySessionForm;
