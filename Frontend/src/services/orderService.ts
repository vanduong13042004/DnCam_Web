import axiosClient from "./axiosClient"
import type { orderItemDto } from "./orderItemService";
export interface OrderDto {
	id: number
	receiverName: string;
	phoneNumber: string;
	shippingAddress: string;
	note: string;
	paymentMethod: number;
	totalAmount: number;
	creationTime: Date;
	status: number;
	items: { productId: number; quantity: number} [];
}

export interface OrderCreateDto {
	receiverName: string;
	phoneNumber: string;
	shippingAddress: string;
	note: string;
	paymentMethod: number;
	status: number;
	items: { productId: number; quantity: number} [];
}
const orderService = {
	CreateOrder: async (payload: OrderCreateDto) => {
    try {
        const response: any = await axiosClient.post('/api/services/app/Order/Create', payload);
        // Create chỉ sinh ra 1 đơn hàng, nên nó là Object (không có items)
        return response.result; 
    } catch (error) {
        console.log('Lỗi khi tạo order', error);
    }
},

getAllOrder: async () => {
    const response: any = await axiosClient.get('/api/services/app/Order/GetAll');
    // Ép lấy mảng items. Nếu hệ thống ngáo trả về null thì fallback về mảng rỗng [] để bảng không bị chết!
    return response.result?.items || []; 
},

updateOrder: async (data: OrderDto): Promise<OrderDto> => {
    const response: any = await axiosClient.put('/api/services/app/Order/Update', data);
    // Update cũng chỉ sửa 1 đơn hàng, trả về Object
    return response.result;
},
getMyOrders: async (): Promise<OrderDto[]> => {
    const res: any = await axiosClient.get(
      "/api/services/app/Order/GetMyOrders"
    );
    return res.result;
  },

  getOrderItems: async (orderId: number): Promise<orderItemDto[]> => {
    const res: any = await axiosClient.get(
      `/api/services/app/OrderItem/GetOrderItemsByOrderId?orderId=${orderId}`
    );
    return res.result;
  },
};


export default orderService