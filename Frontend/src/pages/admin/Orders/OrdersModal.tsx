// src/pages/admin/Orders/OrderDetailModal.tsx
import { Modal, Table, Button, message } from 'antd';
import { useEffect, useState } from 'react';
import orderService, { type OrderDto } from '../../../services/orderService';
import orderItemService, { type orderItemDto } from '../../../services/orderItemService';

interface OrderDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    selectedOrder: OrderDto | null;
}

const OrderDetailModal = ({ isOpen, onClose, selectedOrder }: OrderDetailModalProps) => {
    const [orderItems, setOrderItems] = useState<orderItemDto[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    // Tự động gọi API lấy chi tiết món hàng khi Modal được mở
    useEffect(() => {
        if (isOpen && selectedOrder?.id) {
            fetchOrderItems(selectedOrder.id);
        } else {
            setOrderItems([]); // Dọn dẹp dữ liệu khi đóng Modal
        }
    }, [isOpen, selectedOrder]);

    const fetchOrderItems = async (orderId: number) => {
        try {
            setIsLoading(true);
            const data = await orderItemService.GetOrderItemsByOrderId(orderId);
            setOrderItems(data);
        } catch (error) {
            message.error("Không tải được chi tiết đơn hàng!");
        } finally {
            setIsLoading(false);
        }
    };

    // Nếu không có đơn hàng nào được chọn thì ẩn Modal
    if (!selectedOrder) return null;

    return (
        <Modal
            title={<span className="text-xl font-bold">Chi tiết đơn hàng #{selectedOrder.id}</span>}
            open={isOpen}
            onCancel={onClose}
            width={800}
            footer={[
                <Button key="close" onClick={onClose}>
                    Đóng
                </Button>
            ]}
        >
            <div className="mt-4">
                {/* 1. Phần Thông tin giao hàng */}
                <div className="bg-gray-50 p-4 rounded-md border border-gray-100 mb-6">
                    <h3 className="font-semibold text-lg mb-3 border-b pb-2">Thông tin giao hàng</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <p><span className="text-gray-500">Người nhận:</span> <span className="font-medium">{selectedOrder.receiverName}</span></p>
                        <p><span className="text-gray-500">Số điện thoại:</span> <span className="font-medium">{selectedOrder.phoneNumber}</span></p>
                        <p className="col-span-2"><span className="text-gray-500">Địa chỉ:</span> <span className="font-medium">{selectedOrder.shippingAddress}</span></p>
                        <p className="col-span-2"><span className="text-gray-500">Ghi chú:</span> <span className="font-medium text-red-500">{selectedOrder.note || 'Không có ghi chú'}</span></p>
                    </div>
                </div>

                {/* 2. Phần Bảng danh sách máy ảnh */}
                <h3 className="font-semibold text-lg mb-3">Danh sách sản phẩm</h3>
                <Table
                    dataSource={orderItems}
                    loading={isLoading}
                    rowKey="id"
                    pagination={false}
                    bordered
                    columns={[
                        {
                            title: 'Tên sản phẩm',
                            dataIndex: 'productName',
                            key: 'productName',
                        },
                        {
                            title: 'Đơn giá',
                            dataIndex: 'unitPrice',
                            key: 'unitPrice',
                            render: (price: number) => <span className="font-medium text-blue-600">{price?.toLocaleString('vi-VN')} đ</span>
                        },
                        {
                            title: 'Số lượng',
                            dataIndex: 'quantity',
                            key: 'quantity',
                            align: 'center'
                        },
                        {
                            title: 'Thành tiền',
                            key: 'total',
                            align: 'right',
                            render: (_, item: orderItemDto) => <span className="font-bold text-red-600">{(item.unitPrice * item.quantity).toLocaleString('vi-VN')} đ</span>
                        }
                    ]}
                />

                {/* Tổng kết */}
                <div className="mt-4 text-right">
                    <p className="text-lg">Tổng thanh toán: <span className="text-2xl font-bold text-red-600">{selectedOrder.totalAmount?.toLocaleString('vi-VN')} đ</span></p>
                </div>
            </div>
        </Modal>
    );
};

export default OrderDetailModal;