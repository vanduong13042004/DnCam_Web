import { useEffect, useState } from "react";
import orderService, { type OrderDto } from "../../../services/orderService";
import orderItemService from "../../../services/orderItemService";
import productService from "../../../services/productService1";
import { Button, message, Select, Space } from "antd"; // THÊM: Import Space
import { Table } from 'antd';
import type { ColumnProps } from "antd/es/table";
import OrderDetailModal from "./OrdersModal";

const OrderManager = () => {
    const [orders, setOrders] = useState<OrderDto[]>([])
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState<OrderDto | null>(null);
    
    // 1. THÊM STATE ĐỂ LƯU TRẠNG THÁI BỘ LỌC (null = Tất cả, 0 = Chờ duyệt, 1 = Đang giao...)
    const [statusFilter, setStatusFilter] = useState<number | null>(null);

    useEffect(() => {
        fetchOrders()
    }, [])

    const fetchOrders = async () => {
        try {
            const data = await orderService.getAllOrder();
            setOrders(data)
        } catch (error) {
            message.error("Lỗi khi tải đơn hàng!");
        } finally {
            setIsLoading(false);
        }
    }

    const restoreStockForCanceledOrder = async (orderId: number) => {
        try {
            const items = await orderItemService.GetOrderItemsByOrderId(orderId);

            for (const item of items) {
                const product = await productService.getById(item.productId);
                if (!product) continue;

                const updatedProduct = {
                    ...product,
                    stockQuantity: product.stockQuantity + item.quantity,
                };

                await productService.updateProduct(updatedProduct);
            }
        } catch (error) {
            console.error("Lỗi khi hoàn kho cho đơn hủy:", error);
            message.error("Đơn hàng đã bị hủy nhưng hoàn kho không thành công");
        }
    };

    const handleUpdateStatus = async (order: OrderDto, newStatus: number) => {
        if (order.status === newStatus) {
            return;
        }

        try {
            await orderService.updateOrder({
                ...order,
                status: newStatus,
            });

            if (newStatus === 3) {
                await restoreStockForCanceledOrder(order.id);
            }

            console.log(`Đã gọi API đổi đơn hàng ${order.id} sang trạng thái ${newStatus}`);

            message.success("Cập nhật trạng thái thành công!");
            fetchOrders(); 
        } catch (error) {
            console.error('Lỗi khi cập nhật trạng thái:', error);
            message.error("Lỗi khi cập nhật trạng thái");
        }
    }

    const columns: ColumnProps<OrderDto>[] = [
        {
            title: 'Mã ĐH',
            dataIndex: 'id',
            key: 'id',
            width: 80,
            align: 'center',
        },
        {
            title: 'Tên người dùng',
            dataIndex: 'receiverName',
            key: 'receiverName',
            render: (_: any, item: OrderDto) => <span className="font-semibold text-gray-800">{item.receiverName}</span>,
        },
        {
            title: 'Tổng tiền',
            dataIndex: 'totalAmount',
            key: 'totalAmount',
            render: (amount: number) => <span>{amount?.toLocaleString('vi-VN')} đ</span>
        },
        {
            title: 'Ngày đặt hàng',
            dataIndex: 'creationTime', 
            key: 'creationTime',
            render: (time: string) => <span>{new Date(time).toLocaleDateString('vi-VN')}</span>
        },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            key: 'status',
            render: (status: number, item: OrderDto) => (
                <Select
                    value={status} // Đổi defaultValue thành value để nó cập nhật đúng khi dữ liệu đổi
                    style={{ width: 140 }}
                    onChange={(value) => handleUpdateStatus(item, value)}
                    disabled={status === 3}
                    options={[
                        { value: 0, label: 'Chờ duyệt' },
                        { value: 1, label: 'Đang giao' },
                        { value: 2, label: 'Hoàn thành' },
                        { value: 3, label: 'Đã hủy', disabled: status === 3 },
                    ]}
                />
            )
        },
        {
            title: 'Thao tác',
            key: 'action',
            align: 'center',
            render: (_: any, item: OrderDto) => (
                <Button
                    type="primary"
                    onClick={() => {
                        setSelectedOrder(item);
                        setIsModalOpen(true);
                    }}
                >
                    Xem chi tiết
                </Button>
            )
        }
    ];

    // 2. THÊM LOGIC LỌC DỮ LIỆU Ở FRONTEND TRƯỚC KHI ĐƯA VÀO BẢNG
    const filteredOrders = statusFilter !== null 
        ? orders.filter(order => order.status === statusFilter) 
        : orders;

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800">Quản lý Đơn hàng</h2>
            <p className="text-gray-500 mt-2 mb-4">Trang quản lý đơn hàng sẽ hiển thị tình trạng đơn và chi tiết đặt hàng.</p>
            
            {/* 3. THÊM GIAO DIỆN BỘ LỌC NẰM NGAY TRÊN CÁI BẢNG */}
            <div className="mb-4 flex justify-between items-center">
                <Space>
                    <span className="font-medium text-gray-700">Lọc theo trạng thái:</span>
                    <Select
                        value={statusFilter}
                        style={{ width: 180 }}
                        onChange={(value) => setStatusFilter(value)}
                        options={[
                            { value: null, label: 'Tất cả đơn hàng' },
                            { value: 0, label: 'Chờ duyệt' },
                            { value: 1, label: 'Đang giao' },
                            { value: 2, label: 'Hoàn thành' },
                            { value: 3, label: 'Đã hủy' },
                        ]}
                    />
                </Space>
            </div>

            <Table
                columns={columns}
                dataSource={filteredOrders} // 4. ĐỔI 'orders' THÀNH 'filteredOrders'
                rowKey="id" 
                loading={isLoading}
                pagination={{ pageSize: 10 }} 
                bordered
            />
            
            <OrderDetailModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                selectedOrder={selectedOrder} 
            />
        </div>
    );
};

export default OrderManager;