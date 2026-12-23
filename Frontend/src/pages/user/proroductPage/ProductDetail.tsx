import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import productService, { type ProductDto } from "../../../services/productService1";
import { useCartActions } from "../../../stores/cartStore1";
import { message } from "antd";
import { ShoppingCart, ShieldCheck, Gift, CheckCircle2, ChevronRight, Star } from "lucide-react";

function ProductDetail() {
    const { id } = useParams<{ id: string }>(); 
    const navigate = useNavigate();
    
    const [product, setProduct] = useState<ProductDto | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const cartActions = useCartActions();

    useEffect(() => {
        const fetchProductDetail = async () => {
            try {
                if (id) {
                    const data = await productService.getById(Number(id)); 
                    setProduct(data);
                }
            } catch (error) {
                message.error("Không tìm thấy sản phẩm!");
                navigate('/shop'); 
            } finally {
                setIsLoading(false);
            }
        };

        fetchProductDetail();
    }, [id, navigate]);

    const handleAddToCart = async () => {
        if (!product) return;
        try {
            await cartActions.addToCart(product.id);
            message.success("Đã thêm vào giỏ hàng thành công!");
        } catch (error) {
            message.warning("Vui lòng đăng nhập để mua hàng!");
        }
    };

    if (isLoading) return (
        <div className="min-h-screen bg-[#F8F7F4] flex items-center justify-center">
            <div className="text-center text-[#64748B] flex flex-col items-center gap-3">
                <div className="w-8 h-8 border-4 border-[#0D9488] border-t-transparent rounded-full animate-spin"></div>
                <p className="font-semibold">Đang tải thông tin...</p>
            </div>
        </div>
    );
    
    if (!product) return null;

    return (
        <div className="bg-[#F8F7F4] min-h-screen py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                
                <div className="flex items-center gap-2 text-sm text-[#64748B] mb-8 font-medium">
                    <Link to="/" className="hover:text-[#0D9488] transition-colors">Trang chủ</Link>
                    <ChevronRight className="w-4 h-4" />
                    <Link to="/shop" className="hover:text-[#0D9488] transition-colors">Cửa hàng</Link>
                    <ChevronRight className="w-4 h-4" />
                    <span className="text-[#0F172A]">{product.name}</span>
                </div>

                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 lg:p-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        
                        <div className="relative">
                            <div className="absolute top-6 left-6 bg-[#0F172A] text-white text-xs font-bold px-3 py-1.5 rounded-full z-10 tracking-widest uppercase shadow-md">
                                Mới
                            </div>
                            <div className="absolute top-6 right-6 bg-[#F59E0B] text-white text-xs font-bold px-3 py-1.5 rounded-full z-10 shadow-md">
                                -15%
                            </div>
                            
                            <div className="bg-[#F1F5F9] rounded-2xl aspect-square flex items-center justify-center p-8 border border-gray-100">
                                <img 
                                    src={product.mainImage || "/src/assets/image.png"} 
                                    alt={product.name} 
                                    className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col">
                            <p className="text-[#0D9488] text-sm font-semibold tracking-widest uppercase mb-2">Máy ảnh chính hãng</p>
                            <h1 className="text-4xl font-black text-[#0F172A] mb-4 leading-tight">{product.name}</h1>
                            
                            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-100">
                                <div className="flex gap-0.5">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                                    ))}
                                </div>
                                <span className="text-sm text-[#64748B] hover:text-[#0D9488] cursor-pointer transition-colors">
                                    ({product.stockQuantity})
                                </span>
                                <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                <span className="text-sm text-[#64748B]">
                                    Tình trạng: <span className="text-[#0D9488] font-bold">Còn hàng ({product.stockQuantity || 10})</span>
                                </span>
                            </div>
                            
                            <div className="mb-8">
                                <div className="flex items-end gap-4 mb-2">
                                    <span className="text-5xl font-black text-[#0D9488]">
                                        {product.price?.toLocaleString('vi-VN')} đ
                                    </span>
                                    <span className="text-xl text-[#94A3B8] line-through font-medium mb-1">
                                        {(product.price * 1.15).toLocaleString('vi-VN')} đ
                                    </span>
                                </div>
                                <p className="text-sm text-[#64748B] flex items-center gap-2">
                                    <ShieldCheck className="w-4 h-4 text-[#0D9488]" /> Giá đã bao gồm VAT, hỗ trợ xuất hóa đơn công ty.
                                </p>
                            </div>

                            <div className="border border-gray-200 rounded-2xl mb-8 overflow-hidden bg-white">
                                <div className="bg-[#F8F7F4] px-5 py-3 border-b border-gray-200 flex items-center gap-2 font-bold text-[#0F172A]">
                                    <Gift className="w-5 h-5 text-[#0D9488]" /> Ưu đãi độc quyền
                                </div>
                                <div className="p-5">
                                    <ul className="space-y-4">
                                        {[
                                            `Giảm ngay 50.000đ khi check-in tại cửa hàng.`,
                                            `Tặng túi đựng máy ảnh đa năng trị giá 350.000đ.`,
                                            `Hỗ trợ trả góp 0% qua thẻ tín dụng.`
                                        ].map((perk, index) => (
                                            <li key={index} className="flex items-start gap-3 text-sm text-[#0F172A]">
                                                <div className="w-5 h-5 rounded-full bg-teal-50 text-[#0D9488] flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                                                    {index + 1}
                                                </div>
                                                <span dangerouslySetInnerHTML={{ __html: perk.replace('50.000đ', '<strong class="text-[#0D9488]">50.000đ</strong>').replace('350.000đ', '<strong class="text-[#0D9488]">350.000đ</strong>') }} />
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {product.description && (
                                <div className="mb-10">
                                    <h3 className="font-bold text-[#0F172A] mb-3 text-lg">Đặc điểm nổi bật</h3>
                                    <div className="text-sm text-[#64748B] leading-relaxed text-justify whitespace-pre-wrap bg-[#F8F7F4] p-5 rounded-2xl">
                                        {product.description}
                                    </div>
                                </div>
                            )}

                            <div className="mt-auto pt-4">
                                <button 
                                    onClick={handleAddToCart}
                                    className="group w-full bg-[#0F172A] hover:bg-[#0D9488] text-white font-bold text-lg h-16 rounded-2xl shadow-xl shadow-slate-900/10 transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-3 uppercase tracking-wider"
                                >
                                    <ShoppingCart className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
                                    Thêm Vào Giỏ Hàng
                                </button>
                                <ul className="flex items-center justify-center gap-6 mt-6 text-xs font-medium text-[#64748B]">
                                    <li className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[#0D9488]"/> Giao hàng siêu tốc</li>
                                    <li className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[#0D9488]"/> Bảo hành 24 tháng</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default ProductDetail;