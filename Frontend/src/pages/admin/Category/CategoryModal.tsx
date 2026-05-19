import { useEffect } from "react";
import { Modal, Form, Input, message } from "antd";
import type { CategoryDto } from "../../../services/categoryService";
import categoryService from "../../../services/categoryService";


// 1. KHAI BÁO PROPS (Cái cầu nối giao tiếp với thằng Cha)
interface CategoryModalProps {
    isOpen: boolean;                  // Cha bảo: Mở hay Đóng?
    onClose: () => void;              // Con bẩm báo: "Cha ơi con đóng nhé!"
    onSuccess: () => void;            // Con bẩm báo: "Cha ơi lưu thành công rồi, load lại bảng đi!"
    editingData?: CategoryDto | null; // Cha ném data sang nếu là Edit, ném null nếu là Thêm mới
}

const CategoryModal = ({ isOpen, onClose, onSuccess, editingData }: CategoryModalProps) => {
    const [form] = Form.useForm();

    // 2. LẮNG NGHE SỰ KIỆN MỞ MODAL
    useEffect(() => {
        if (isOpen) {
            if (editingData) {
                // NẾU LÀ EDIT: Bơm dữ liệu cũ vào Form
                form.setFieldsValue(editingData);
            } else {
                // NẾU LÀ THÊM MỚI: Xóa sạch dữ liệu cũ trong Form đi
                form.resetFields();
            }
        }
    }, [isOpen, editingData, form]);

    // 3. XỬ LÝ KHI BẤM NÚT LƯU
    const handleSubmit = async (values: any) => {
        try {
            if (editingData) {
                // GỌI API UPDATE
                await categoryService.editCategories({ ...values, id: editingData.id });
                message.success("Cập nhật danh mục thành công!");
            } else {
                // GỌI API CREATE
                await categoryService.createCategories(values);
                message.success("Thêm mới danh mục thành công!");
            }
            
            // Bẩm báo cho Cha biết để đóng Modal và load lại dữ liệu
            onSuccess(); 
            onClose();   
        } catch (error) {
            message.error("Có lỗi xảy ra, vui lòng thử lại!");
        }
    };

    return (
        <Modal 
            // Tiêu đề thay đổi linh hoạt dựa vào việc có editingData hay không
            title={editingData ? "Sửa danh mục" : "Thêm danh mục mới"} 
            open={isOpen} 
            onCancel={onClose}
            onOk={() => form.submit()}
            okText="Lưu lại"
            cancelText="Hủy"
        >
            <Form form={form} layout="vertical" onFinish={handleSubmit}>
                <Form.Item 
                    name="name" 
                    label="Tên danh mục" 
                    rules={[{ required: true, message: 'Vui lòng nhập tên danh mục!' }]}
                >
                    <Input placeholder="Ví dụ: Máy ảnh Sony..." />
                </Form.Item>

                <Form.Item name="description" label="Mô tả">
                    <Input.TextArea rows={4} placeholder="Nhập mô tả..." />
                </Form.Item>
                
                <Form.Item name="parentId" label="ID Danh mục cha">
                    <Input type="number" />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default CategoryModal;