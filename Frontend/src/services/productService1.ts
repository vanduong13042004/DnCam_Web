import axiosClient from './axiosClient'
export interface ProductDto {
    id: number;
    categoryId: number
    brandId: number
    name: string
    price: number
    stockQuantity: number
    mainImage: string
    description: string
    isActive: boolean
    creationTime: Date
}
const productService = {
   getAll: async (categoryId?: number): Promise<ProductDto[]> => {
        const params: any = { 
            MaxResultCount: 1000 
        };
        
        if (categoryId) {
            params.categoryId = categoryId;
        }

        let response: any = await axiosClient.get('/api/services/app/Product/GetAll', { params });
        return response.result?.items || response.result || response;
    },
    updateProduct: async (data:ProductDto): Promise<ProductDto[]> =>{
        const response:any = await axiosClient.put('/api/services/app/Product/Update',data)
        return response.result
    },
    createProduct: async (data:ProductDto): Promise<ProductDto[]> =>{
        const response:any = await axiosClient.post('/api/services/app/Product/Create',data)
        return response.result
    },
    deleteProduct: async (id:number): Promise<void>=>{
        await axiosClient.delete('/api/services/app/Product/Delete',{params:{id}})
    }
};
export default productService;