import { Button, Form, InputNumber, Modal, Select } from 'antd';
import { useModel } from 'umi';

interface GoalFormProps {
	visible: boolean;
	onCancel: () => void;
	subjectId?: string;
	subjects: any[];
	onSuccess: () => void;
}

const GoalForm: React.FC<GoalFormProps> = ({ visible, onCancel, subjectId, subjects, onSuccess }) => {
	const [form] = Form.useForm();
	const { addMonthlyGoal } = useModel('learningtracker');

	const handleSubmit = (values: any) => {
		const currentDate = new Date();
		const month = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}`;

		addMonthlyGoal(values.subjectId || subjectId, month, values.targetHours);

		form.resetFields();
		onSuccess();
		onCancel();
	};

	return (
		<Modal
			title="Thiết Lập Mục Tiêu Tháng Này"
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
				initialValues={{ subjectId }}
			>
				{!subjectId && (
					<Form.Item
						name="subjectId"
						label="Môn Học"
						rules={[{ required: true, message: 'Vui lòng chọn môn học' }]}
					>
						<Select placeholder="Chọn môn học">
							{subjects.map((s) => (
								<Select.Option key={s.id} value={s.id}>
									{s.name}
								</Select.Option>
							))}
						</Select>
					</Form.Item>
				)}
				<Form.Item
					name="targetHours"
					label="Mục Tiêu Giờ Học (giờ)"
					rules={[{ required: true, message: 'Vui lòng nhập mục tiêu giờ học' }]}
				>
					<InputNumber min={0} placeholder="10" />
				</Form.Item>
				<Form.Item>
					<Button type="primary" htmlType="submit" block>
						Thiết Lập
					</Button>
				</Form.Item>
			</Form>
		</Modal>
	);
};

export default GoalForm;
