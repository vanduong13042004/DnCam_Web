import { CameraOutlined, FolderOpenOutlined, GlobalOutlined, ShoppingCartOutlined, UserOutlined } from "@ant-design/icons";
import { Navigate, NavLink, Outlet, useNavigate } from "react-router-dom";

const AdminLayout = () => {
    const navigate = useNavigate();
    const isAdminAuthenticated = typeof window !== 'undefined' && localStorage.getItem('isAdminAuthenticated') === 'true';

    if (!isAdminAuthenticated) {
        return <Navigate to="/login" replace />;
    }
    // Sửa lại class một chút để menu hiển thị dạng khối (block) dàn trải ra cho đẹp
    const navItemClass = ({ isActive }: { isActive: boolean }) =>
        `block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
            isActive 
            ? 'bg-slate-900 text-white shadow-md' 
            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
        }`;

    return (
        <div className="flex min-h-screen bg-slate-50 text-slate-900 font-sans">
            
            <aside className="w-64 bg-white border-r border-slate-200  flex-col shadow-sm z-10 hidden md:flex">
                <div className="p-6 border-b border-slate-100">
                    <NavLink to="/admin" className="text-2xl font-bold text-slate-900 tracking-tight">
                        Dn_Cam Admin
                    </NavLink>
                    <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-semibold">
                        Bảng điều khiển
                    </p>
                </div>

                {/* Khu vực Menu Điều hướng */}
                <nav className="flex-1 p-4 flex flex-col gap-2 overflow-y-auto">
                    {/* Thêm chữ 'end' để tránh lỗi sáng cả 2 nút khi vào trang con */}
                    <NavLink to="/admin" end className={navItemClass}><GlobalOutlined /> Tổng quan</NavLink>
                    
                    <div className="mt-4 mb-2 px-4 text-xs font-semibold text-slate-400 uppercase">Quản lý</div>
                    
                    <NavLink to="/admin/categories" className={navItemClass}><FolderOpenOutlined /> Danh mục</NavLink>
                    <NavLink to="/admin/Products" className={navItemClass}><CameraOutlined /> Sản phẩm</NavLink>
                    <NavLink to="/admin/orders" className={navItemClass}><ShoppingCartOutlined /> Đơn hàng</NavLink>
                    <NavLink to="/admin/users" className={navItemClass}><UserOutlined />Người dùng</NavLink>
                </nav>

                <div className="p-4 border-t border-slate-100 space-y-2">
                    <NavLink to="/" className="flex items-center justify-center w-full px-4 py-2 text-sm text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors font-medium">
                        ← Về trang cửa hàng
                    </NavLink>
                    <button
                        onClick={() => {
                            localStorage.removeItem('isAdminAuthenticated');
                            navigate('/login');
                        }}
                        className="flex items-center justify-center w-full px-4 py-2 text-sm text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors font-medium"
                    >
                        Đăng xuất admin
                    </button>
                </div>
            </aside>

            <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
                
                <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-end px-8 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-sm">
                            A
                        </div>
                        <span className="text-sm font-semibold text-slate-700">Admin</span>
                    </div>
                </header>

                {/* Vùng chứa các Component con (Table, Form, Dashboard...) */}
                <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
                    {/* Các Component như CategoryManager, Dashboard sẽ được nhét vào Outlet này */}
                    <Outlet />
                </main>
                
            </div>
            
        </div>
    );
};

export default AdminLayout;