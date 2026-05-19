import type { ProductDto } from "../../../services/productService1";
import type { CategoryDto } from "../../../services/categoryService";
import { Form, Input, message, Modal, Select } from "antd";
import { useEffect } from "react";
import productService from "../../../services/productService1";

interface ProductModalProps {
    isOpen?: boolean;
    onClose: () => void;
    onSuccess: () => void;
    editingData?: ProductDto | null;
    categories: CategoryDto[]
}
const ProductModal = ({ categories, isOpen, onClose, onSuccess, editingData }: ProductModalProps) => {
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
                await productService.updateProduct({ ...values, id: editingData.id });
                message.success("Cập nhật sản phẩm thành công!");
            } else {
                // GỌI API CREATE
                await productService.createProduct(values);
                message.success("Thêm mới sản phẩm thành công!");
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
            title={editingData ? "Sửa sản phẩm" : "Thêm sản phẩm mới"}
            open={isOpen}
            onCancel={onClose}
            onOk={() => form.submit()}
            okText="Lưu lại"
            cancelText="Hủy"
        >
            <Form form={form} layout="vertical" onFinish={handleSubmit}>
                <Form.Item
                    name="name"
                    label="Tên sản phẩm"
                    rules={[{ required: true, message: 'Vui lòng nhập tên sản phẩm!' }]}
                >
                    <Input placeholder="Ví dụ: Máy ảnh Sony..." />
                </Form.Item>

                <Form.Item name="categoryId" label="Danh mục sản phẩm">
                    <Select
                        placeholder="Chọn danh mục"
                        options={categories.map(item => ({
                            label: item.name,
                            value: item.id
                        }))}
                    />



                </Form.Item>

                <Form.Item name="brandId" label="Id Thương hiệu">
                    <Input placeholder="Nhập id Brand" />
                </Form.Item>
                <Form.Item name="price" label="Giá sản phẩm">
                    <Input type="number" placeholder="Nhập giá sản phẩm" />
                </Form.Item>
                <Form.Item name="stockQuantity" label="Số lượng trong kho">
                    <Input type="number" placeholder="Nhập id Brand" />
                </Form.Item>
                <Form.Item name="mainImage" label="UploadImage">
                    {/* <upload  /> */}
                </Form.Item>
                <Form.Item name="description" label="Mô tả">
                    <Input placeholder="Mô tả" />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default ProductModal;
