import { useEffect, useState } from "react";
import { Table, Button, Space, Tag, Popconfirm, message } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import categoryService, { type CategoryDto } from "../../../services/categoryService";
import CategoryModal from "./CategoryModal";
const CategoryManager = () => {
    const [categories, setCategories] = useState<CategoryDto[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingData, setEditingData] = useState<CategoryDto | null>(null);
    // 1. DATA: Gọi API không có gì thay đổi
    useEffect(() => {
        fetchCategories();
    }, []);
    const handleOpenEdit = (record: CategoryDto) => {
        setEditingData(record); // Gửi record sang để thằng con biết là Sửa
        setIsModalOpen(true);
    };
    const handleOpenCreate = () => {
        setEditingData(null); // Gửi null sang để thằng con biết là Thêm mới
        setIsModalOpen(true);
    };
    const fetchCategories = async () => {
        setIsLoading(true);
        try {
            const data = await categoryService.getAllCategories();
            setCategories(data);
        } catch (error) {
            message.error("Lỗi khi tải danh mục!"); // Dùng thông báo xịn của Antd thay cho alert()
        } finally {
            setIsLoading(false);
        }
    };

    // Hàm phụ trợ in nhãn (Tag) cho đẹp
    const getParentName = (parentId: number | null) => {
        if (!parentId) return <Tag color="blue">Danh mục gốc</Tag>;
        const parent = categories.find(c => c.id === parentId);
        return <Tag color="cyan">{parent ? parent.name : "Không xác định"}</Tag>;
    };

    // 2. COLUMNS: Định nghĩa các cột cho Bảng
    const columns = [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
            width: 80,
            align: 'center' as const,
        },
        {
            title: 'Tên danh mục',
            dataIndex: 'name',
            key: 'name',
            // render giúp em tùy biến CSS của cái ô đó
            render: (text: string) => <span className="font-semibold text-gray-800">{text}</span>, 
        },
        {
            title: 'Mô tả',
            dataIndex: 'description',
            key: 'description',
        },
        {
            title: 'Thuộc danh mục',
            dataIndex: 'parentId', // Lấy parentId để xét
            key: 'parentId',
            render: (parentId: number | null) => getParentName(parentId),
        },
        {
            title: 'Thao tác',
            key: 'action',
            align: 'center' as const,
            render: (_: any, record: CategoryDto) => (
                <Space size="middle">
                    <Button type="text" icon={<EditOutlined />} onClick={() => handleOpenEdit(record)} />
                    {/* Popconfirm là cái bong bóng hỏi "Bạn có chắc muốn xóa không?" */}
                    <Popconfirm
                        title="Xóa danh mục"
                        description="Bạn có chắc chắn muốn xóa danh mục này không?"
                        onConfirm={async () => {
                            try {
                                await categoryService.deleteCategories(record.id);
                                message.success('Xóa thành công');
                                setCategories(categories.filter(cat => cat.id !== record.id));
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
    ];

    // 3. RENDER UI
    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Quản lý Danh mục</h2>
                    <p className="text-gray-500 text-sm mt-1">Phân loại máy ảnh, ống kính và phụ kiện</p>
                </div>
                {/* Nút thêm mới của Antd */}
                <Button type="primary" icon={<PlusOutlined />} onClick={handleOpenCreate} size="large" className="bg-purple-600">
                    Thêm danh mục
                </Button>
            </div>

            {/* Component Bảng thần thánh của Antd */}
            <Table
                columns={columns}
                dataSource={categories}
                rowKey="id" // Báo cho Antd biết ID là khóa chính (thay cho vòng lặp key={item.id})
                loading={isLoading}
                pagination={{ pageSize: 10 }} // Tự động làm phân trang 10 dòng/trang!
                bordered
            />
            <CategoryModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                onSuccess={fetchCategories} // Thành công thì chạy hàm này để lấy data mới
                editingData={editingData} 
            />
        </div>
    );
};

export default CategoryManager;