import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { message } from "antd";
import { ShoppingCart } from "lucide-react";
import type { ProductDto } from "../../../services/productService1";
import { useCartActions } from "../../../stores/cartStore1";
import productService from "../../../services/productService1";

interface ProductListProps {
    categoryId?: number | null;
    searchTerm?: string;
    limit?: number; 
}

function ProductList({ categoryId, searchTerm = "", limit }: ProductListProps) {
    const [products, setProducts] = useState<ProductDto[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const cartActions = useCartActions();

    // LẤY DỮ LIỆU TỪ BACKEND
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setIsLoading(true);
                const response = await productService.getAll(categoryId || undefined);
                setProducts(response);
            } catch (error) {
                console.error("Lỗi khi tải sản phẩm:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchProducts();
    }, [categoryId]);

    // HÀM THÊM GIỎ HÀNG
    const handleAddToCart = async (productId: number) => {
        try {
            await cartActions.addToCart(productId);
            message.success("Đã thêm máy ảnh vào giỏ hàng thành công!");
        } catch (error: any) {
            message.error(error?.response?.data?.error?.message || "Cần đăng nhập để mua hàng nhé!");
        }
    };

    // LỌC THEO TÊN
    let displayProducts = products.filter((item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (limit) {
        displayProducts = displayProducts.slice(0, limit);
    }

    return (
        <div className="w-full">
            {/* LƯỚI SẢN PHẨM */}
            {isLoading ? (
                <div className="text-center py-20 text-gray-500">Đang tải sản phẩm...</div>
            ) : displayProducts.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
                    <p className="text-xl text-gray-900 font-bold">Không tìm thấy sản phẩm</p>
                    <p className="text-gray-500 text-sm mt-1">Vui lòng thử từ khóa khác.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {displayProducts.map((item) => (
                        <div key={item.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col">
                            <Link to={`/product/${item.id}`} className="relative h-52 bg-[#F1F5F9] flex items-center justify-center p-4">
                                <img
                                    src={item.mainImage || "/src/assets/image.png"}
                                    alt={item.name}
                                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                                />
                                <span className="absolute top-3 left-3 bg-[#0D9488] text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                                    Mới
                                </span>
                            </Link>

                            <div className="p-5 flex flex-col flex-1">
                                <p className="text-gray-400 text-xs font-semibold uppercase mb-1">Máy ảnh</p>
                                <Link to={`/product/${item.id}`}>
                                    <h3 className="font-bold text-gray-900 text-base leading-snug mb-2 line-clamp-2 hover:text-[#0D9488] transition-colors">
                                        {item.name}
                                    </h3>
                                </Link>

                                <div className="flex items-center gap-0.5 mb-4 text-yellow-400">
                                    ★★★★★ <span className="text-gray-400 text-xs ml-1">({item.stockQuantity})</span>
                                </div>

                                <div className="mt-auto flex items-center justify-between">
                                    <p className="text-[#0D9488] font-black text-lg">
                                        {item.price?.toLocaleString('vi-VN')} đ
                                    </p>
                                    <button
                                        onClick={() => handleAddToCart(item.id)}
                                        className="w-10 h-10 bg-gray-900 text-white rounded-xl flex items-center justify-center hover:bg-[#0D9488] shadow-md transition-colors"
                                    >
                                        <ShoppingCart className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default ProductList;