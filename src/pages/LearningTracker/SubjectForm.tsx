import { Button, Form, Input, InputNumber, Modal } from 'antd';
import { useModel } from 'umi';

interface SubjectFormProps {
	visible: boolean;
	onCancel: () => void;
	isEdit?: boolean;
	editId?: string;
	initialValue?: string;
	onSuccess: () => void;
}

const SubjectForm: React.FC<SubjectFormProps> = ({ visible, onCancel, isEdit, editId, initialValue, onSuccess }) => {
	const [form] = Form.useForm();
	const { addSubject, updateSubject } = useModel('learningtracker');

	const handleSubmit = (values: { name: string }) => {
		if (isEdit && editId) {
			updateSubject(editId, values.name);
		} else {
			addSubject(values.name);
		}
		form.resetFields();
		onSuccess();
		onCancel();
	};

	return (
		<Modal
			title={isEdit ? 'Sửa Môn Học' : 'Thêm Môn Học'}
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
				initialValues={{ name: initialValue }}
			>
				<Form.Item
					name="name"
					label="Tên Môn Học"
					rules={[{ required: true, message: 'Vui lòng nhập tên môn học' }]}
				>
					<Input placeholder="Toán, Văn, Anh, ..." />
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

export default SubjectForm;
