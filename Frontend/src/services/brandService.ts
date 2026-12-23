import axiosClient from "./axiosClient"

export interface BrandDto{
    name: string,
    logUrl: string
}
const brandService = {
    getAll : async ():Promise<BrandDto[]> =>{
        const response :any = await axiosClient.get("/api/services/app/Brand/GetAll")
        return response.result.items
    }
}
export default brandService;