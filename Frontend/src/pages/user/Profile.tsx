import { Form, Input, Button, message, Card, Tabs } from "antd";
import { useEffect, useState } from "react";
import userService from "../../services/userService";

const ProfilePage = () => {
    // Tách làm 2 form riêng biệt để quản lý state độc lập
    const [profileForm] = Form.useForm();
    const [passwordForm] = Form.useForm();
    
    const [loadingProfile, setLoadingProfile] = useState(false);
    const [loadingPassword, setLoadingPassword] = useState(false);

    useEffect(() => {
        userService.getMyProfile().then(data => {
            profileForm.setFieldsValue(data);
        });
    }, [profileForm]);

    // Xử lý API Cập nhật thông tin
    const onFinishProfile = async (values: any) => {
        setLoadingProfile(true);
        try {
            await userService.updateMyProfile({
                surname: values.surname,
                name: values.name,
                phoneNumber: values.phoneNumber
            });
            message.success("Cập nhật thông tin thành công!");
        } catch (error: any) {
            message.error(error.response?.data?.error?.message || "Có lỗi xảy ra!");
        } finally {
            setLoadingProfile(false);
        }
    };

    // Xử lý API Đổi mật khẩu
    const onFinishPassword = async (values: any) => {
        setLoadingPassword(true);
        try {
            // Sếp nhớ đảm bảo trong userService.ts đã có hàm changePassword gọi đúng API nhé
            await userService.changePassword({
                currentPassword: values.currentPassword,
                newPassword: values.newPassword
            });
            message.success("Đổi mật khẩu thành công!");
            passwordForm.resetFields(); // Reset form cho sạch sẽ sau khi đổi xong
        } catch (error: any) {
            // Hứng câu chửi bằng tiếng Việt từ Backend trả về
            message.error(error.response?.data?.error?.message || "Đổi mật khẩu thất bại!");
        } finally {
            setLoadingPassword(false);
        }
    };

    // Giao diện Tab 1: Hồ sơ
    const ProfileTab = (
        <Form form={profileForm} layout="vertical" onFinish={onFinishProfile}>
            <Form.Item name="emailAddress" label="Email đăng nhập">
                <Input disabled className="bg-gray-50" />
            </Form.Item>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Form.Item name="surname" label="Họ" rules={[{ required: true, message: 'Vui lòng nhập họ!' }]}> 
                    <Input placeholder="Nhập họ..." />
                </Form.Item>

                <Form.Item name="name" label="Tên" rules={[{ required: true, message: 'Vui lòng nhập tên!' }]}> 
                    <Input placeholder="Nhập tên..." />
                </Form.Item>
            </div>

            <Form.Item name="phoneNumber" label="Số điện thoại" rules={[{ required: true, message: 'Vui lòng nhập SĐT!' }]}>
                <Input placeholder="Nhập số điện thoại..." />
            </Form.Item>

            <Button type="primary" htmlType="submit" loading={loadingProfile}>
                Lưu thay đổi
            </Button>
        </Form>
    );

    // Giao diện Tab 2: Đổi mật khẩu
    const PasswordTab = (
        <Form form={passwordForm} layout="vertical" onFinish={onFinishPassword}>
            <Form.Item 
                name="currentPassword" 
                label="Mật khẩu hiện tại" 
                rules={[{ required: true, message: 'Vui lòng nhập mật khẩu hiện tại!' }]}
            >
                <Input.Password placeholder="••••••••" />
            </Form.Item>

            <Form.Item 
                name="newPassword" 
                label="Mật khẩu mới" 
                rules={[
                    { required: true, message: 'Vui lòng nhập mật khẩu mới!' },
                    { min: 6, message: 'Mật khẩu phải có ít nhất 6 ký tự!' }
                ]}
            >
                <Input.Password placeholder="••••••••" />
            </Form.Item>

            {/* Ant Design hỗ trợ logic check trùng mật khẩu cực xịn ở đây */}
            <Form.Item 
                name="confirmNewPassword" 
                label="Nhập lại mật khẩu mới" 
                dependencies={['newPassword']}
                rules={[
                    { required: true, message: 'Vui lòng xác nhận mật khẩu mới!' },
                    ({ getFieldValue }) => ({
                        validator(_, value) {
                            if (!value || getFieldValue('newPassword') === value) {
                                return Promise.resolve();
                            }
                            return Promise.reject(new Error('Mật khẩu không khớp!'));
                        },
                    }),
                ]}
            >
                <Input.Password placeholder="••••••••" />
            </Form.Item>

            <Button type="primary" htmlType="submit" loading={loadingPassword} danger>
                Đổi mật khẩu
            </Button>
        </Form>
    );

    return (
        <Card title="Quản lý hồ sơ cá nhân" className="max-w-lg mx-auto mt-10 shadow-sm">
            <Tabs 
                defaultActiveKey="1" 
                items={[
                    { key: '1', label: 'Thông tin chung', children: ProfileTab },
                    { key: '2', label: 'Đổi mật khẩu', children: PasswordTab },
                ]} 
            />
        </Card>
    );
};

export default ProfilePage;