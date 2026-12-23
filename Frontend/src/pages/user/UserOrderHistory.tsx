import { useEffect, useState } from "react";
import { Table, Tag, message, Card, Descriptions } from "antd";
import orderService from "../../services/orderService";

const UserOrderHistory = () => {
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [expandedData, setExpandedData] = useState<any>({});

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const data = await orderService.getMyOrders();
            setOrders(data);
        } catch {
            message.error("Lỗi tải đơn hàng");
        } finally {
            setLoading(false);
        }
    };

    const fetchItems = async (orderId: number) => {
        if (expandedData[orderId]) return;
        const items = await orderService.getOrderItems(orderId);
        setExpandedData((prev: any) => ({ ...prev, [orderId]: items }));
    };

    const columns: any = [
        { title: "Mã ĐH", dataIndex: "id" },
        {
            title: "Trạng thái",
            dataIndex: "status",
            render: (s: number) => {
                const colors = ["orange", "blue", "green", "red"];
                const text = ["Chờ duyệt", "Đang giao", "Hoàn thành", "Đã hủy"];
                return <Tag color={colors[s]}>{text[s]}</Tag>;
            },
        },
        {
            title: "Tổng tiền",
            dataIndex: "totalAmount",
            render: (v: number) => v.toLocaleString("vi-VN") + " đ",
        },
        {
            title: "Ngày đặt",
            dataIndex: "creationTime",
            render: (v: string) => new Date(v).toLocaleDateString("vi-VN"),
        },
    ];

    return (
        <div className="max-w-6xl mx-auto py-10 px-4">
            <h2 className="text-3xl font-black mb-6 text-gray-800">Lịch sử đơn hàng</h2>

            <Table
                columns={columns}
                dataSource={orders}
                loading={loading}
                rowKey="id"
                expandable={{
                    onExpand: (expanded, record) => { if (expanded) fetchItems(record.id); },
                    expandedRowRender: (record) => {
                        const items = expandedData[record.id] || [];
                        return (
                            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                                <Descriptions title="Thông tin người nhận" bordered size="small" className="mb-4 bg-white p-4 rounded-lg">
                                    <Descriptions.Item label="Người nhận">{record.receiverName}</Descriptions.Item>
                                    <Descriptions.Item label="Số ĐT">{record.phoneNumber}</Descriptions.Item>
                                    <Descriptions.Item label="Địa chỉ" span={2}>{record.shippingAddress}</Descriptions.Item>
                                    <Descriptions.Item label="Ghi chú" span={3}>{record.note || "Không có"}</Descriptions.Item>
                                </Descriptions>

                                <Table
                                    columns={[
                                        {
                                            title: "Sản phẩm",
                                            dataIndex: "productName",
                                            render: (text) => <span className="font-semibold">{text}</span>
                                        },
                                        {
                                            title: "Số lượng",
                                            dataIndex: "quantity",
                                            align: 'center'
                                        },
                                        {
                                            title: "Giá",
                                            dataIndex: "unitPrice",
                                            render: (v: number) => v.toLocaleString("vi-VN") + " đ",
                                        },
                                    ]}
                                    dataSource={items}
                                    pagination={false}
                                    rowKey="id"
                                    size="small"
                                />
                            </div>
                        );
                    },
                }}
            />
        </div>
    );
};

export default UserOrderHistory;