import axiosClient from "./axiosClient"
export interface UserDto{
    id: number;
    emailAddress: string;
    name: string;
    surname: string;
    phoneNumber: string;
}

export interface UserProfileUpdateDto {
    name: string;
    surname: string;
    phoneNumber: string;
}

const userService = {
    getAll: async ():Promise<UserDto[]> => {
        const response: any = await axiosClient.get("/api/services/app/User/GetAll")
        console.log('aaaaaaaa',response.result.items)
        return response.result.items
    },
    deleteUserDto: async (id:number) =>{
        await axiosClient.delete("/api/services/app/User/Delete", { params: { id } })
    },
    updateProfile: async (data: UserDto): Promise<UserDto> => {
        const response: any = await axiosClient.put("/api/services/app/User/Update", data);
        return response.result;
    },
    
    getMyProfile: async (): Promise<UserProfileUpdateDto> => {
        const response: any = await axiosClient.get("/api/services/app/Profile/GetMyProfile"); 
        return response.result;
    },
    
    // Cập nhật thông tin chính mình
    updateMyProfile: async (data: UserProfileUpdateDto): Promise<void> => {
        await axiosClient.put("/api/services/app/Profile/UpdateMyProfile", data);
    },
    // Trong file userService.ts

   

    // Đổi mật khẩu
    changePassword: async (data: any) => {
        return await axiosClient.post("/api/services/app/Profile/ChangePassword", data);
    }

};

export default  userService