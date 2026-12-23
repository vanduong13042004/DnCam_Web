import { useEffect, useState } from "react";
import { Camera, Truck, Shield, HeadphonesIcon, Award, Search } from "lucide-react"; // Import thêm Search
import type { CategoryDto } from "../../../services/categoryService";
import categoryService from "../../../services/categoryService";
import ProductList from "./ProductList";

const ShopPage = () => {
    const [categories, setCategories] = useState<CategoryDto[]>([]);
    const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
    const [expandedMenuId, setExpandedMenuId] = useState<number | null>(null);
    
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        categoryService.getAllCategories().then(data => {
            setCategories(data);
        });
    }, []);

    const mainCategories = categories.filter(c => c.parentId === null);

    return (
        <div className="bg-[#F8F7F4] min-h-screen pb-20 pt-10">
            <div className="max-w-7xl mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row gap-8">

                    <div className="w-full md:w-64 shrink-0">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 sticky top-6">
                            <h3 className="text-lg font-bold text-gray-900 uppercase mb-5 tracking-wider flex items-center gap-2 border-b pb-3">
                                <span>☰</span> DANH MỤC
                            </h3>
                            <ul className="space-y-1">
                                <li onClick={() => setSelectedCategoryId(null)} className={`py-2.5 px-4 rounded-lg cursor-pointer text-sm font-medium transition-colors ${selectedCategoryId === null ? "bg-teal-50 text-teal-700 font-bold" : "text-gray-600 hover:bg-gray-50 hover:text-teal-600"}`}>
                                    Tất cả sản phẩm
                                </li>
                                {mainCategories.map((mainCat) => {
                                    const subCategories = categories.filter(c => c.parentId === mainCat.id);
                                    const hasChildren = subCategories.length > 0;
                                    const isExpanded = expandedMenuId === mainCat.id;

                                    return (
                                        <li key={mainCat.id} className="mb-1">
                                            <div className={`flex justify-between items-center py-2.5 px-4 rounded-lg cursor-pointer text-sm font-medium transition-colors ${selectedCategoryId === mainCat.id && !hasChildren ? "bg-teal-50 text-teal-700" : "text-gray-600 hover:bg-gray-50 hover:text-teal-600"}`}
                                                onClick={() => {
                                                    if (hasChildren) setExpandedMenuId(isExpanded ? null : mainCat.id);
                                                    else setSelectedCategoryId(mainCat.id);
                                                }}
                                            >
                                                <span>{mainCat.name}</span>
                                                {hasChildren && <span className="text-[10px] text-gray-400">{isExpanded ? '▲' : '▼'}</span>}
                                            </div>
                                            {hasChildren && isExpanded && (
                                                <ul className="pl-4 mt-1 mb-2 space-y-1 border-l-2 border-teal-100 ml-4">
                                                    {subCategories.map(subCat => (
                                                        <li key={subCat.id} onClick={() => setSelectedCategoryId(subCat.id)} className={`cursor-pointer text-sm py-2 px-3 rounded-md transition-colors ${selectedCategoryId === subCat.id ? "bg-teal-50 text-teal-700 font-medium" : "text-gray-500 hover:text-teal-600 hover:bg-gray-50"}`}>
                                                            {subCat.name}
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>

                    <div className="flex-1 min-w-0">
                        
                        <div className="bg-[#111827] rounded-t-2xl p-8 relative overflow-hidden">
                            <div className="absolute right-0 top-0 w-64 h-64 border-[1px] border-white/10 rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
                            <div className="relative z-10">
                                <span className="inline-flex items-center gap-2 text-[#34D399] text-xs font-bold tracking-widest uppercase mb-2">
                                    <Camera className="w-4 h-4" /> BỘ SƯU TẬP
                                </span>
                                <h1 className="text-4xl font-black text-white mb-2">
                                    Tất Cả <span className="text-[#34D399]">Sản Phẩm</span>
                                </h1>
                                <p className="text-gray-400 text-sm max-w-md">Khám phá thiết bị nhiếp ảnh chính hãng, từ máy ảnh fullframe đến ống kính góc rộng.</p>
                            </div>
                        </div>

                        <div className="bg-white rounded-b-2xl p-4 shadow-sm border border-gray-100 mb-8 flex justify-end">
                            <div className="relative w-full sm:w-72">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Tìm kiếm máy ảnh..."
                                    value={searchTerm} 
                                    onChange={(e) => setSearchTerm(e.target.value)} 
                                    className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-[#34D399] bg-gray-50"
                                />
                            </div>
                        </div>

                        <ProductList categoryId={selectedCategoryId} searchTerm={searchTerm} />
                    </div>

                </div>
            </div>

            {/* --- TRUST BANNER (Giữ nguyên) --- */}
            <div className="max-w-7xl mx-auto px-4 md:px-6 mt-20">
                <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { icon: <Truck className="w-8 h-8" />, label: 'Miễn phí vận chuyển', sub: 'Đơn từ 500K' },
                            { icon: <Shield className="w-8 h-8" />, label: 'Bảo hành chính hãng', sub: 'Lên đến 24 tháng' },
                            { icon: <HeadphonesIcon className="w-8 h-8" />, label: 'Hỗ trợ liên tục 24/7', sub: 'Tư vấn tận tâm' },
                            { icon: <Award className="w-8 h-8" />, label: 'Bảo mật thanh toán', sub: 'An toàn tuyệt đối' },
                        ].map((item) => (
                            <div key={item.label} className="flex flex-col items-center justify-center gap-3">
                                <div className="text-[#111827]">{item.icon}</div>
                                <div>
                                    <p className="text-sm font-bold text-gray-900">{item.label}</p>
                                    <p className="text-xs text-gray-500 mt-1">{item.sub}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShopPage;