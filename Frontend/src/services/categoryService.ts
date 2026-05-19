import axiosClient from "./axiosClient"

export interface CategoryDto {
    id: number,
    name: string,
    description: string,
    parentId: number | null
}

export type CreateCategoryDto = Omit<CategoryDto, 'id'>;

const categoryService = {
    getAllCategories: async (): Promise<CategoryDto[]> => {
        const response: any = await axiosClient('/api/services/app/Category/GetAll');
        return response.result?.items || response.result || response;
    },
    deleteCategories: async (id: number): Promise<void> => {
        await axiosClient.delete('/api/services/app/Category/Delete', {
            params: { id }
        });
    },
    editCategories: async (data: CategoryDto): Promise<CategoryDto> => {
        const response: any = await axiosClient.put('/api/services/app/Category/Update', data);
        return response.result;
    },
    createCategories: async (data: CreateCategoryDto): Promise<CategoryDto> => {
        const response: any = await axiosClient.post('/api/services/app/Category/Create', data);
        return response.result;
    }

}
export default categoryService
