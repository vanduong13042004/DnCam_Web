import { useEffect, useState } from "react";
import type { ProductDto } from "../../../services/productService1";
import productService from "../../../services/productService1";
import type { CategoryDto } from "../../../services/categoryService";
import categoryService from "../../../services/categoryService";
import { Button, message, Popconfirm, Table, Space } from "antd";
import { DeleteOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";
import ProductModal from "./ProductModal";

const ProductManager = () => {
    const [products, setProducts] = useState<ProductDto[]>([])
    const [categories, setCategories] = useState<CategoryDto[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [editingData, setEditingData] = useState<ProductDto | null>(null)
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
    
    useEffect(() => {
        fetchProducts()
        fetchCategories()
    }, [])
    
    const fetchProducts = async () => {
        setIsLoading(true)
        try{
            const data = await productService.getAll();
            setProducts(data);
        } catch (error) {
            message.error('lỗi khi tải sản phẩm')
        } finally{
            setIsLoading(false)
        }
    }

    const fetchCategories = async () => {
        try {
            const data = await categoryService.getAllCategories();
            // Lọc bỏ những danh mục có parentId là null
            setCategories(data.filter(cat => cat.parentId !== null));
        } catch (error) {
            message.error('Lỗi khi tải danh mục')
        }
    }
    const handleOpenCreate =()=>{
        setEditingData(null)
        setIsModalOpen(true)
    }
    const handleOpenEdit =(record: ProductDto)=> {
        setEditingData(record);
        setIsModalOpen(true);
    }
    const columns = [
        {
            title: 'ID',
            dataIndex: 'id',
            key:'id',
            width: 80,
            align: 'center' as const
        },
        {
            title: 'Name',
            dataIndex: 'name',
            key:'name',
            width: 80,
            align: 'center' as const
        },
        {
            title: 'CategoryId',
            dataIndex: 'categoryId',
            key:'CategoryId',
            width: 80,
            align: 'center' as const
        },
        {
            title: 'BrandId',
            dataIndex: 'brandId',
            key:'brandId',
            width: 80,
            align: 'center' as const
        },
        {
            title: 'Price',
            dataIndex: 'price',
            key:'price',
            width: 80,
            align: 'center' as const
        },
        {
            title: 'StockQuantity',
            dataIndex: 'stockQuantity',
            key:'stockQuantity',
            width: 80,
            align: 'center' as const
        },
        {
            title: 'MainImage',
            dataIndex: 'mainImage',
            key:'mainImage',
            width: 80,
            align: 'center' as const
        },
        {
            title: 'Description',
            dataIndex: 'description',
            key:'description',
            width: 80,
            align: 'center' as const
        },
        {
            title: 'Thao tác',
            key:'action',
            width: 80,
            align: 'center' as const,
            render: (_: any, record: ProductDto) => (
                <Space size="middle">
                    <Button type="text" icon={<EditOutlined />} onClick={() => handleOpenEdit(record)} />
                    {/* Popconfirm là cái bong bóng hỏi "Bạn có chắc muốn xóa không?" */}
                    <Popconfirm
                        title="Xóa danh mục"
                        description="Bạn có chắc chắn muốn xóa sản phẩm này không?"
                        onConfirm={async () => {
                            try {
                                await productService.deleteProduct(record.id);
                                message.success('Xóa thành công');
                                setProducts(products.filter(cat => cat.id !== record.id));
                            } catch (error) {
                                message.error('Lỗi khi xóa danh mục!');
                            }
                        }}
                        okText="Đồng ý"
                        cancelText="Hủy"
                    >
                        <Button type="text" danger icon={<DeleteOutlined />} />
                    </Popconfirm>
                </Space>
            ),
        },
    ]
    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Quản lý Sản Phẩm</h2>
                    {/* <p className="text-gray-500 text-sm mt-1">Phân loại máy ảnh, ống kính và phụ kiện</p> */}
                </div>
                {/* Nút thêm mới của Antd */}
                <Button type="primary" icon={<PlusOutlined />} onClick={handleOpenCreate} size="large" className="bg-purple-600">
                    Thêm sản phẩm
                </Button>
            </div>

            {/* Component Bảng thần thánh của Antd */}
            <Table
                columns={columns}
                dataSource={products}
                rowKey="id" // Báo cho Antd biết ID là khóa chính (thay cho vòng lặp key={item.id})
                loading={isLoading}
                pagination={{ pageSize: 10 }} // Tự động làm phân trang 10 dòng/trang!
                bordered
            />
            <ProductModal 
                categories={categories}
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                onSuccess={fetchProducts} // Thành công thì chạy hàm này để lấy data mới
                editingData={editingData} 
            />
        </div>
    );
};

export default ProductManager;