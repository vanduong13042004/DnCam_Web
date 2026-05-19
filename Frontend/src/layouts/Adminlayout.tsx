import { NavLink, Outlet } from "react-router-dom";

const AdminLayout = () => {
    const navItemClass = ({ isActive }: { isActive: boolean }) =>
        `block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
            isActive 
            ? 'bg-slate-900 text-white shadow-md' 
            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
        }`;

    return (
        // Bọc ngoài cùng bằng flex để chia 2 cột (Trái/Phải)
        <div className="flex min-h-screen bg-slate-50 text-slate-900 font-sans">
            
            <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shadow-sm z-10 hidden md:flex">
                <div className="p-6 border-b border-slate-100">
                    <NavLink to="/admin" className="text-2xl font-bold text-slate-900 tracking-tight">
                        Dn_Cam 
                    </NavLink>
                    <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-semibold">
                        Bảng điều khiển
                    </p>
                </div>

                {/* Khu vực Menu Điều hướng */}
                <nav className="flex-1 p-4 flex flex-col gap-2 overflow-y-auto">
                    {/* Thêm chữ 'end' để tránh lỗi sáng cả 2 nút khi vào trang con */}
                    <NavLink to="/admin" end className={navItemClass}>📊 Tổng quan</NavLink>
                    
                    <div className="mt-4 mb-2 px-4 text-xs font-semibold text-slate-400 uppercase">Quản lý</div>
                    
                    <NavLink to="/admin/categories" className={navItemClass}>📁 Danh mục</NavLink>
                    <NavLink to="/admin/Products" className={navItemClass}>📸 Sản phẩm</NavLink>
                    <NavLink to="/admin/orders" className={navItemClass}>🛒 Đơn hàng</NavLink>
                </nav>

                {/* Khu vực Nút chức năng phụ ở đáy Sidebar */}
                <div className="p-4 border-t border-slate-100">
                    <NavLink to="/" className="flex items-center justify-center w-full px-4 py-2 text-sm text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors font-medium">
                        ← Về trang cửa hàng
                    </NavLink>
                </div>
            </aside>

            {/* --- CỘT BÊN PHẢI: NỘI DUNG CHÍNH --- */}
            <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
                
                {/* Header nhỏ phía trên nội dung (Tùy chọn) */}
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