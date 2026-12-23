import type { ProductDto } from "../../../services/productService1";
import type { CategoryDto } from "../../../services/categoryService";
import { Form, Input, message, Modal, Select, Button } from "antd"; // Import thêm Button và Spin
import { useEffect, useState } from "react"; // Import thêm useState
import productService from "../../../services/productService1";
import cloudinaryService from "../../../services/cloudinaryService"; // Chắc chắn đường dẫn này đúng nhé sếp

interface ProductModalProps {
    isOpen?: boolean;
    onClose: () => void;
    onSuccess: () => void;
    editingData?: ProductDto | null;
    categories: CategoryDto[]
}

const ProductModal = ({ categories, isOpen, onClose, onSuccess, editingData }: ProductModalProps) => {
    const [form] = Form.useForm();
    
    // STATE CHO CLOUDINARY
    const [isUploading, setIsUploading] = useState(false);
    const [previewImage, setPreviewImage] = useState<string>("");

    useEffect(() => {
        if (isOpen) {
            if (editingData) {
                form.setFieldsValue(editingData);
                setPreviewImage(editingData.mainImage || ""); 
            } else {
                form.resetFields();
                setPreviewImage("");
            }
        }
    }, [isOpen, editingData, form]);

    const handleUploadToCloudinary = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        try {
            setIsUploading(true);
            const url = await cloudinaryService.uploadImage(file);
            
            form.setFieldsValue({ mainImage: url }); 
            setPreviewImage(url); 
            
            message.success("Tải ảnh lên thành công!");
        } catch (error) {
            message.error("Lỗi khi tải ảnh, vui lòng thử lại!");
        } finally {
            setIsUploading(false);
            event.target.value = ''; 
        }
    };

    const handleSubmit = async (values: any) => {
        try {
            if (editingData) {
                await productService.updateProduct({ ...values, id: editingData.id });
                message.success("Cập nhật sản phẩm thành công!");
            } else {
                await productService.createProduct(values);
                message.success("Thêm mới sản phẩm thành công!");
            }

            onSuccess();
            onClose();
        } catch (error) {
            message.error("Có lỗi xảy ra, vui lòng thử lại!");
        }
    };

    return (
        <Modal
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
                    <Input type="number" placeholder="Nhập số lượng" />
                </Form.Item>
                
                <Form.Item name="mainImage" label="Ảnh sản phẩm">
                    <input 
                        type="file" 
                        accept="image/*" 
                        id="cloudinary-upload" 
                        style={{ display: 'none' }} 
                        onChange={handleUploadToCloudinary}
                    />
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <Button 
                            onClick={() => document.getElementById('cloudinary-upload')?.click()}
                            loading={isUploading}
                            style={{ width: 'fit-content' }}
                        >
                            {isUploading ? 'Đang tải lên...' : 'Chọn ảnh từ máy tính'}
                        </Button>

                        <Input 
                            value={previewImage} 
                            readOnly 
                            placeholder="Link ảnh sẽ tự động điền vào đây..." 
                        />

                        {previewImage && (
                            <img 
                                src={previewImage} 
                                alt="Preview" 
                                style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #d9d9d9' }} 
                            />
                        )}
                    </div>
                </Form.Item>

                <Form.Item name="description" label="Mô tả">
                    <Input placeholder="Mô tả chi tiết" />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default ProductModal;