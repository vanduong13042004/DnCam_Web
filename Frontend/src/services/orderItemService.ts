import axiosClient from "./axiosClient"

export interface orderItemDto{
    id: number;
    orderId: number,
    productId: number,
    quantity: number,
    unitPrice: number,
}
const orderItemService = {
    getAllOrderItem : async() =>{
        const response : any = await axiosClient.get('/api/services/app/OrderItem/GetAll')
         return response.result?.items || response.result || response;
    },
    GetOrderItemsByOrderId : async(orderId: number) =>{
    const response: any = await axiosClient.get('/api/services/app/OrderItem/GetOrderItemsByOrderId', 
         {
				params: {
					orderId: orderId
				}
			}
    )
    return response.result?.items || response.result || response;
}
}
export default orderItemService