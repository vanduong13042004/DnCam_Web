import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ShoppingCart, Trash2, Plus, Minus, ArrowLeft, AlertCircle, Camera, Tag, Lock, RotateCcw, Truck } from "lucide-react";
import type { CartDetailDto } from "../../services/cartService";
import { useCartActions, useCarts, useSelectedItems } from "../../stores/cartStore1";

const Cart = () => {
  const navigate = useNavigate();
  const cartActions = useCartActions();
  const listItemCart = useCarts();
  const selectedItemIds = useSelectedItems();
  const selectedItems = listItemCart.filter(item => selectedItemIds.includes(item.id));

  useEffect(() => {
    cartActions.fetchCart();
  }, [cartActions]);

  const summary = selectedItems.reduce(
    (acc, item) => {
      acc.quantity += item.quantity;
      acc.subTotal += item.productPrice * item.quantity;
      return acc;
    },
    { quantity: 0, subTotal: 0 }
  );

  const shippingFee = summary.subTotal >= 500000 ? 0 : summary.quantity > 0 ? 30000 : 0;
  const finalTotalAmount = summary.subTotal + shippingFee;
  const isAllSelected = listItemCart.length > 0 && selectedItemIds.length === listItemCart.length;

  const handleRemoveItem = async (id: number) => {
    await cartActions.removeCartItem(id);
  };

  const handleRemoveSelected = async () => {
    if (window.confirm("Bạn có chắc chắn muốn xóa các sản phẩm đã chọn?")) {
      await cartActions.removeSelectItems();
    }
  };

  const handleUpdateQuantity = (item: CartDetailDto, quantity: number) => {
    cartActions.updateItemQuantity(item, quantity);
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4]">

      {/* ── PAGE HEADER ── */}
      <section className="relative bg-gradient-to-br from-[#0F172A] via-[#1b263b] to-[#0F172A] overflow-hidden py-12">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-[360px] h-[360px] opacity-10 pointer-events-none">
          <svg viewBox="0 0 360 360" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="180" cy="180" r="170" stroke="white" strokeWidth="1"/>
            <circle cx="180" cy="180" r="120" stroke="white" strokeWidth="1"/>
            <circle cx="180" cy="180" r="70"  stroke="white" strokeWidth="1"/>
            {[0,45,90,135,180,225,270,315].map((deg) => (
              <line key={deg} x1="180" y1="10" x2="180" y2="350"
                stroke="white" strokeWidth="0.6"
                transform={`rotate(${deg} 180 180)`} />
            ))}
          </svg>
        </div>
        <div className="absolute top-0 left-1/4 w-56 h-56 bg-[#0D9488] opacity-10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 container mx-auto px-6 lg:px-16 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 text-[#0D9488] text-xs font-bold tracking-widest uppercase mb-3">
              <ShoppingCart className="w-3.5 h-3.5" /> Mua sắm
            </span>
            <h1 className="text-4xl font-black text-white leading-tight">
              Giỏ <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0D9488] to-[#34D399]">Hàng</span>
            </h1>
            <p className="text-[#94A3B8] mt-1 text-sm">
              {listItemCart.length} sản phẩm đang chờ bạn
            </p>
          </div>
          <button
            onClick={() => navigate('/shop')}
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-5 py-2.5 rounded-xl transition-all backdrop-blur-sm text-sm self-start sm:self-auto"
          >
            <ArrowLeft className="w-4 h-4" /> Tiếp Tục Mua Sắm
          </button>
        </div>
      </section>

      <div className="container mx-auto px-6 lg:px-16 py-10">

        {/* ── EMPTY STATE ── */}
        {listItemCart.length === 0 ? (
          <div className="text-center py-28 bg-white rounded-3xl border border-gray-100 shadow-sm">
            <div className="w-24 h-24 bg-[#F1F5F9] rounded-full flex items-center justify-center mx-auto mb-6">
              <Camera className="w-12 h-12 text-[#CBD5E1]" />
            </div>
            <p className="text-2xl font-black text-[#0F172A] mb-2">Giỏ hàng trống</p>
            <p className="text-[#94A3B8] mb-8 max-w-sm mx-auto text-sm leading-relaxed">
              Có vẻ như bạn chưa chọn được chiếc máy ảnh ưng ý nào. Hãy dạo một vòng shop nhé!
            </p>
            <button
              onClick={() => navigate('/shop')}
              className="inline-flex items-center gap-2 bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold px-8 py-4 rounded-xl transition-all shadow-lg shadow-teal-900/20 hover:-translate-y-0.5"
            >
              <ShoppingCart className="w-4 h-4" /> Khám Phá Sản Phẩm
            </button>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">

            {/* ── LEFT: ITEM LIST ── */}
            <div className="flex-1 space-y-4 min-w-0">

              {/* Select all bar */}
              <div className="bg-white px-5 py-3.5 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <label className="flex items-center gap-3 cursor-pointer group select-none">
                  <input
                    type="checkbox"
                    className="w-4.5 h-4.5 rounded accent-[#0D9488] cursor-pointer"
                    checked={isAllSelected}
                    onChange={() => cartActions.toggleSelectAll()}
                  />
                  <span className="font-semibold text-[#0F172A] group-hover:text-[#0D9488] transition-colors text-sm">
                    Chọn tất cả
                    <span className="ml-1.5 text-[#94A3B8] font-normal">({listItemCart.length} sản phẩm)</span>
                  </span>
                </label>
                <button
                  onClick={handleRemoveSelected}
                  disabled={selectedItemIds.length === 0}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-400 hover:text-red-600 disabled:text-[#CBD5E1] disabled:cursor-not-allowed transition-colors py-1.5 px-3 rounded-lg hover:bg-red-50 disabled:hover:bg-transparent"
                >
                  <Trash2 className="w-4 h-4" />
                  Xóa đã chọn {selectedItemIds.length > 0 && `(${selectedItemIds.length})`}
                </button>
              </div>

              {/* Cart items */}
              {listItemCart.map((item) => (
                <div
                  key={item.id}
                  className={`bg-white rounded-2xl shadow-sm border transition-all duration-200 overflow-hidden
                    ${selectedItemIds.includes(item.id)
                      ? 'border-[#0D9488]/40 shadow-[#0D9488]/5 shadow-md'
                      : 'border-gray-100 hover:border-gray-200'}`}
                >
                  <div className="p-5 flex gap-4">

                    {/* Checkbox */}
                    <div className="flex items-center pt-1">
                      <input
                        type="checkbox"
                        className="w-4.5 h-4.5 rounded accent-[#0D9488] cursor-pointer"
                        checked={selectedItemIds.includes(item.id)}
                        onChange={() => cartActions.toggleSelectItem(item.id)}
                      />
                    </div>

                    {/* Image */}
                    <Link to={`/product/${item.productId || item.id}`} className="flex-shrink-0">
                      <div className="w-24 h-24 bg-gradient-to-br from-[#F1F5F9] to-[#E2E8F0] rounded-xl flex items-center justify-center overflow-hidden group">
                        <img
                          src={item.mainImage || "/src/assets/image.png"}
                          alt={item.productName}
                          className="w-full h-full object-contain p-2 group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    </Link>

                    {/* Info + Controls */}
                    <div className="flex-1 min-w-0 flex flex-col sm:flex-row gap-3">

                      {/* Product info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-[#94A3B8] text-xs font-semibold uppercase tracking-wider mb-1">Máy ảnh</p>
                        <Link to={`/product/${item.productId || item.id}`}>
                          <h3 className="font-bold text-[#0F172A] text-base leading-snug line-clamp-2 hover:text-[#0D9488] transition-colors mb-2">
                            {item.productName}
                          </h3>
                        </Link>
                        <p className="text-[#0D9488] font-black text-lg">
                          {item.productPrice.toLocaleString('vi-VN')}
                          <span className="text-sm font-semibold ml-0.5">đ</span>
                        </p>
                        {item.stockQuantity <= 5 ? (
                          <p className="text-orange-500 text-xs font-semibold flex items-center gap-1 mt-1">
                            <AlertCircle className="w-3 h-3" /> Chỉ còn {item.stockQuantity} sản phẩm
                          </p>
                        ) : (
                          <p className="text-emerald-500 text-xs font-medium mt-1">✓ Còn hàng</p>
                        )}
                      </div>

                      {/* Right side: quantity + subtotal + delete */}
                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 sm:min-w-[130px]">

                        {/* Delete */}
                        <button
                          onClick={() => handleRemoveItem(item.id)}
                          className="p-1.5 text-[#CBD5E1] hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          title="Xóa"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                        {/* Subtotal */}
                        <div className="text-right">
                          <p className="text-xs text-[#94A3B8] mb-0.5">Thành tiền</p>
                          <p className="font-black text-[#0F172A] text-lg">
                            {(item.productPrice * item.quantity).toLocaleString('vi-VN')}đ
                          </p>
                        </div>

                        {/* Quantity */}
                        <div className="inline-flex items-center bg-[#F8F7F4] border border-gray-200 rounded-xl overflow-hidden">
                          <button
                            onClick={() => handleUpdateQuantity(item, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className="w-8 h-8 flex items-center justify-center text-[#64748B] hover:bg-white hover:text-[#0D9488] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center font-black text-[#0F172A] text-sm">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => handleUpdateQuantity(item, item.quantity + 1)}
                            disabled={item.quantity >= item.stockQuantity}
                            className="w-8 h-8 flex items-center justify-center text-[#64748B] hover:bg-white hover:text-[#0D9488] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                      </div>
                    </div>
                  </div>

                  {/* Selected indicator bar */}
                  {selectedItemIds.includes(item.id) && (
                    <div className="h-0.5 bg-gradient-to-r from-[#0D9488] to-[#34D399]" />
                  )}
                </div>
              ))}
            </div>

            <div className="w-full lg:w-[360px] flex-shrink-0">
              <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden sticky top-6">

                {/* Summary header */}
                <div className="bg-gradient-to-r from-[#0F172A] to-[#1E293B] px-6 py-4">
                  <h2 className="text-white font-black text-lg">Tóm Tắt Đơn Hàng</h2>
                  <p className="text-[#94A3B8] text-xs mt-0.5">{selectedItems.length} sản phẩm đã chọn</p>
                </div>

                <div className="p-6 space-y-4">

                  {/* Line items */}
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#64748B]">Tạm tính</span>
                      <span className="font-semibold text-[#0F172A]">{summary.subTotal.toLocaleString('vi-VN')}đ</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#64748B]">Phí giao hàng</span>
                      {shippingFee === 0 ? (
                        <span className="font-semibold text-emerald-500">Miễn phí</span>
                      ) : (
                        <span className="font-semibold text-[#0F172A]">{shippingFee.toLocaleString('vi-VN')}đ</span>
                      )}
                    </div>
                  </div>

                  {/* Free shipping nudge */}
                  {summary.subTotal > 0 && summary.subTotal < 500000 && (
                    <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 text-xs text-amber-700 flex items-start gap-2">
                      <Tag className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                      <span>
                        Mua thêm <strong>{(500000 - summary.subTotal).toLocaleString('vi-VN')}đ</strong> để được miễn phí giao hàng!
                      </span>
                    </div>
                  )}

                  {/* Total */}
                  <div className="border-t border-gray-100 pt-4">
                    <div className="flex justify-between items-end">
                      <span className="font-bold text-[#0F172A]">Tổng cộng</span>
                      <div className="text-right">
                        <p className="text-2xl font-black text-[#0D9488]">
                          {finalTotalAmount.toLocaleString('vi-VN')}đ
                        </p>
                        <p className="text-[10px] text-[#94A3B8]">Đã bao gồm VAT</p>
                      </div>
                    </div>
                  </div>

                  {/* CTA */}
                  <button
                    onClick={() => navigate("/Checkout")}
                    disabled={selectedItems.length === 0}
                    className="w-full bg-[#0D9488] hover:bg-[#0F766E] disabled:bg-gray-200 disabled:cursor-not-allowed text-white disabled:text-gray-400 font-bold py-4 rounded-xl transition-all duration-200 shadow-lg shadow-teal-900/20 hover:shadow-teal-900/30 hover:-translate-y-0.5 disabled:shadow-none disabled:translate-y-0 flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Thanh Toán
                    {selectedItems.length > 0 && (
                      <span className="bg-white/20 text-xs px-2 py-0.5 rounded-full">
                        {selectedItems.length}
                      </span>
                    )}
                  </button>

                  {selectedItems.length === 0 && (
                    <p className="text-center text-xs text-[#94A3B8]">
                      Chọn ít nhất 1 sản phẩm để thanh toán
                    </p>
                  )}

                  {/* Trust signals */}
                  <div className="pt-2 border-t border-gray-100 grid grid-cols-3 gap-2 text-center">
                    {[
                      { icon: <Lock className="w-5 h-5 mx-auto text-[#0D9488]" />, label: 'Thanh toán an toàn' },
                      { icon: <RotateCcw className="w-5 h-5 mx-auto text-[#0D9488]" />, label: 'Đổi trả 7 ngày' },
                      { icon: <Truck className="w-5 h-5 mx-auto text-[#0D9488]" />, label: 'Giao hàng nhanh' },
                    ].map((t) => (
                      <div key={t.label} className="text-[10px] text-[#94A3B8] leading-relaxed">
                        <div className="mb-1">{t.icon}</div>
                        <p>{t.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;