import { useEffect, useState } from "react";
import userService, { type UserDto } from "../../../services/userService";
import { Button, message, Popconfirm, Table } from "antd";
import { DeleteOutlined, UserOutlined } from "@ant-design/icons";

const UserManager = ()=> {
    const [users, setUsers] = useState<UserDto[]>([])
    useEffect(()=>{
        fetchUser()
    },[])
    const fetchUser  = async ()=>{
        const data = await userService.getAll()
        setUsers(data)
        console.log(data)
    }
    const handleDeleteUser= async (id:number)=>{
        await userService.deleteUserDto(id)
        message.success("Đã xóa người dùng thành công!");
        fetchUser()
    }
    const columns = [
        {
            title : 'name',
            dataIndex: 'name',
            key: 'idfhf',
            width: 80,
            align: 'center' as const,
            render:(_:any,item: UserDto) => <span>{item.name}</span>
        },
        {
            title : 'Ảnh đại diện',
            dataIndex: 'id',
            key: 'idfd',
            width: 80,
            align: 'center' as const,
            render:(item: UserDto) => <span>{}</span>
        },
        {
            title : 'Email',
            dataIndex: 'EmailAddress',
            key: 'idd',
            width: 80,
            align: 'center' as const,
            render:(_:any,item: UserDto) => <span>{item.emailAddress}</span>
        },
        {
            title : 'Địa chỉ',
            dataIndex: 'id',
            key: 'idf2',
            width: 80,
            align: 'center' as const,
            render:(_:any,item: UserDto) => <span>{item.id}</span>
        },
        {
            title : 'SĐT',
            dataIndex: 'phoneNumber',
            key: 'phoneNumber',
            width: 80,
            align: 'center' as const,
            render:(_:any,item: UserDto) => <span>{item.phoneNumber}</span>
        },
        {
            title : 'Action',
            dataIndex: 'action',
            key: 'action',
            width: 80,
            align: 'center' as const,
            render:(_:any,item: UserDto) => (
                <div className="flex justify-center gap-2">
                    {/* 1. NÚT VAI TRÒ (Màu xanh blue) */}
                    <Button 
                        type="primary" 
                        icon={<UserOutlined />}
                        // Giả sử sếp có trường roleNames, nếu là Admin thì hiện Quản trị, không thì hiện Nhân viên
                        // className="bg-blue-500"
                    >
                        user
                    </Button>

                    {/* 2. NÚT CHẶN / MỞ CHẶN (Màu vàng/xanh lá) */}
                    {/* <Button 
                        style={{ 
                            backgroundColor: item.isActive ? '#faad14' : '#52c41a', // Đang active thì nút vàng (để chặn), đang khóa thì nút xanh (để mở)
                            color: 'white',
                            borderColor: 'transparent'
                        }}
                        icon={item.isActive ? <StopOutlined /> : <CheckOutlined />}
                        onClick={() => handleToggleBlock(item.id, item.isActive)}
                    >
                        {item.isActive ? 'Chặn' : 'Mở chặn'}
                    </Button> */}

                    {/* 3. NÚT XÓA (Màu đỏ có xác nhận) */}
                    <Popconfirm
                        title="Xóa tài khoản"
                        description={`Sếp có chắc chắn muốn xóa ${item.name} không?`}
                        onConfirm={() => handleDeleteUser(item.id)}
                        okText="Xóa luôn"
                        cancelText="Hủy"
                        okButtonProps={{ danger: true }}
                    >
                        <Button 
                            danger 
                            type="primary"
                            icon={<DeleteOutlined />}
                        >
                            Xóa
                        </Button>
                    </Popconfirm>
                </div>
            )
        }
    ]
    return (
        <div>
            <Table
                columns={columns}
                dataSource={users}
                rowKey="id" // Báo cho Antd biết ID là khóa chính (thay cho vòng lặp key={item.id})
                // loading={isLoading}
                pagination={{ pageSize: 10 }} // Tự động làm phân trang 10 dòng/trang!
                bordered
            />
        </div>
    )
}
export default UserManager