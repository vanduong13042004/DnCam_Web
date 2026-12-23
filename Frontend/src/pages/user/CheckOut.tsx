import { useState } from "react";
import { ArrowRight, AlertCircle, Truck, Package, CreditCard, MapPin, Phone, User, FileText, ShoppingCart, CheckCircle2, HeadphonesIcon, Shield, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCartActions, useCarts, useSelectedItems } from "../../stores/cartStore1";
import orderService, { type OrderCreateDto } from "../../services/orderService";
import productService, { type ProductDto } from "../../services/productService1";

const CheckOut = () => {
  const navigate = useNavigate();
  const cartActions = useCartActions();
  const selectedItemIds = useSelectedItems();
  const listItemCart = useCarts();
  const selectedItems = listItemCart.filter(item => selectedItemIds.includes(item.id));

  const [receiverName, setReceiverName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [priceWarnings, setPriceWarnings] = useState<Array<{ productName: string; oldPrice: number; newPrice: number }>>([]);
  const [pendingPayload, setPendingPayload] = useState<OrderCreateDto | null>(null);

  const itemsTotal = selectedItems.reduce((sum, item) => sum + (item.productPrice * item.quantity), 0);
  const shippingFee = itemsTotal >= 500000 ? 0 : selectedItems.length > 0 ? 30000 : 0;
  const finalTotalAmount = itemsTotal + shippingFee;
  const isFormValid = receiverName && phoneNumber && shippingAddress;

  const submitOrder = async (payload: OrderCreateDto) => {
    setLoading(true);
    setError('');
    try {
      await orderService.CreateOrder(payload);

      for (const item of selectedItems) {
        const productId = item.productId ?? item.id;
        const latestProduct = await productService.getById(productId);

        if (latestProduct) {
          const updatedProduct: ProductDto = {
            ...latestProduct,
            stockQuantity: Math.max(0, latestProduct.stockQuantity - item.quantity),
          };

          await productService.updateProduct(updatedProduct);
        }
      }

      setOrderSuccess(true);
      setPriceWarnings([]);
      setPendingPayload(null);
      await cartActions.fetchCart();
    } catch (err) {
      console.error("Lỗi khi đặt hàng:", err);
      setError('Có lỗi xảy ra, vui lòng thử lại!');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckPriceChanges = async () => {
    if (!isFormValid) {
      setError('Vui lòng điền đầy đủ thông tin giao hàng');
      return;
    }

    const payload: OrderCreateDto = {
      receiverName,
      phoneNumber,
      shippingAddress,
      note,
      paymentMethod: 0,
      status: 0,
      items: selectedItems.map(item => ({ productId: item.productId ?? item.id, quantity: item.quantity }))
    };

    const warnings: Array<{ productName: string; oldPrice: number; newPrice: number }> = [];

    for (const item of selectedItems) {
      try {
        const productId = item.productId ?? item.id;
        const latestProduct = await productService.getById(productId);

        if (latestProduct?.stockQuantity !== undefined && latestProduct.stockQuantity < item.quantity) {
          setError(`Sản phẩm "${item.productName}" hiện chỉ còn ${latestProduct.stockQuantity} sản phẩm`);
          return;
        }

        if (latestProduct?.price !== undefined && latestProduct.price !== item.productPrice) {
          warnings.push({
            productName: item.productName,
            oldPrice: item.productPrice,
            newPrice: latestProduct.price,
          });
        }
      } catch (err) {
        console.warn('Không thể kiểm tra giá mới cho sản phẩm:', item.productName, err);
      }
    }

    if (warnings.length > 0) {
      setPriceWarnings(warnings);
      setPendingPayload(payload);
      return;
    }

    setPriceWarnings([]);
    setPendingPayload(null);
    await submitOrder(payload);
  };

  const handleConfirmWithLatestPrice = async () => {
    if (!pendingPayload) return;
    await submitOrder(pendingPayload);
  };

  const inputClass = "w-full px-4 py-3 bg-[#F8F7F4] border border-gray-200 rounded-xl text-[#0F172A] placeholder-[#94A3B8] text-sm focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 focus:border-[#0D9488] transition-all";

  if (orderSuccess) return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => { setOrderSuccess(false); }} />

      <div className="relative w-full max-w-lg mx-4">
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-6">
          <button
            onClick={() => { setOrderSuccess(false); }}
            className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white shadow flex items-center justify-center text-gray-500"
            aria-label="Close"
          >
            ✕
          </button>

          <div className="flex flex-col items-center text-center gap-3">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-[#0D9488] text-white rounded-full mb-1">
              <CheckCircle2 className="w-7 h-7" strokeWidth={2} />
            </div>
            <h3 className="text-2xl font-bold">Đặt Hàng Thành Công!</h3>
            <p className="text-sm text-[#64748B]">Cảm ơn bạn — đơn hàng đã được ghi nhận.</p>
            <div className="w-full mt-4">
              <button
                onClick={() => { setOrderSuccess(false); navigate('/shop'); }}
                className="w-full bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold py-3 rounded-xl transition-all duration-200 shadow-lg"
              >
                Tiếp Tục Mua Sắm
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F7F4]">

      <section className="relative bg-gradient-to-br from-[#0F172A] via-[#1b263b] to-[#0F172A] overflow-hidden py-12">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2  opacity-10 pointer-events-none">
          <svg viewBox="0 0 360 360" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="180" cy="180" r="170" stroke="white" strokeWidth="1" />
            <circle cx="180" cy="180" r="120" stroke="white" strokeWidth="1" />
            <circle cx="180" cy="180" r="70" stroke="white" strokeWidth="1" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line key={deg} x1="180" y1="10" x2="180" y2="350"
                stroke="white" strokeWidth="0.6" transform={`rotate(${deg} 180 180)`} />
            ))}
          </svg>
        </div>
        <div className="absolute top-0 left-1/4 w-56 h-56 bg-[#0D9488] opacity-10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 container mx-auto px-6 lg:px-16">
          <span className="inline-flex items-center gap-2 text-[#0D9488] text-xs font-bold tracking-widest uppercase mb-3">
            <ShoppingCart className="w-3.5 h-3.5" /> Đặt hàng
          </span>
          <h1 className="text-4xl font-black text-white leading-tight">
            Thanh <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0D9488] to-[#34D399]">Toán</span>
          </h1>
          <p className="text-[#94A3B8] mt-1 text-sm">Hoàn tất thông tin để xác nhận đơn hàng</p>
        </div>

        {/* Step indicator */}
        <div className="relative z-10 container mx-auto px-6 lg:px-16 mt-8">
          <div className="flex items-center max-w-sm">
            {[
              { label: 'Giỏ hàng', done: true },
              { label: 'Thanh toán', active: true },
              { label: 'Hoàn tất', done: false },
            ].map((step, i) => (
              <div key={step.label} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center gap-1.5">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black
                    ${step.done ? 'bg-[#0D9488] text-white'
                      : step.active ? 'bg-white text-[#0F172A]'
                        : 'bg-white/20 text-white/40'}`}>
                    {step.done ? '✓' : i + 1}
                  </div>
                  <span className={`text-[10px] font-semibold whitespace-nowrap
                    ${step.active ? 'text-white' : step.done ? 'text-[#0D9488]' : 'text-white/40'}`}>
                    {step.label}
                  </span>
                </div>
                {i < 2 && (
                  <div className={`h-px flex-1 mx-2 mb-4 ${step.done ? 'bg-[#0D9488]' : 'bg-white/20'}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container mx-auto px-6 lg:px-16 py-10">

        {/* Error alert */}
        {error && (
          <div className="mb-6 flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 px-5 py-3.5 rounded-xl">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        {priceWarnings.length > 0 && (
          <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-5 py-4 text-amber-800">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-semibold">Một số sản phẩm đã thay đổi giá</p>
                <ul className="mt-2 space-y-1 text-sm">
                  {priceWarnings.map((warning) => (
                    <li key={`${warning.productName}-${warning.oldPrice}`}>
                      <span className="font-medium">{warning.productName}</span>: giá cũ{' '}
                      <span className="line-through">{warning.oldPrice.toLocaleString('vi-VN')}đ</span>{' '}
                      → giá mới {warning.newPrice.toLocaleString('vi-VN')}đ
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    onClick={handleConfirmWithLatestPrice}
                    disabled={loading}
                    className="rounded-lg bg-[#0D9488] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0F766E] disabled:cursor-not-allowed disabled:bg-gray-300"
                  >
                    Tiếp tục đặt hàng với giá mới
                  </button>
                  <button
                    onClick={() => {
                      setPriceWarnings([]);
                      setPendingPayload(null);
                    }}
                    className="rounded-lg border border-amber-300 px-4 py-2 text-sm font-semibold text-amber-700 hover:bg-amber-100"
                  >
                    Đóng
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-8">

          {/* ── LEFT: FORM ── */}
          <div className="flex-1 space-y-5">

            {/* Shipping info */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-3">
                <div className="w-8 h-8 bg-[#0D9488]/10 rounded-lg flex items-center justify-center">
                  <Truck className="w-4 h-4 text-[#0D9488]" />
                </div>
                <h2 className="font-black text-[#0F172A]">Thông Tin Giao Hàng</h2>
              </div>
              <div className="p-6 space-y-4">

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A] uppercase tracking-wider mb-2">
                    <User className="w-3 h-3 text-[#0D9488]" /> Họ và Tên <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={receiverName}
                    onChange={(e) => setReceiverName(e.target.value)}
                    placeholder="Nguyễn Văn A"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A] uppercase tracking-wider mb-2">
                    <Phone className="w-3 h-3 text-[#0D9488]" /> Số Điện Thoại <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="0912 345 678"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A] uppercase tracking-wider mb-2">
                    <MapPin className="w-3 h-3 text-[#0D9488]" /> Địa Chỉ Giao Hàng <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder="Số nhà, tên đường, phường/xã, quận/huyện, tỉnh/thành phố"
                    rows={3}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A] uppercase tracking-wider mb-2">
                    <FileText className="w-3 h-3 text-[#94A3B8]" />
                    <span>Ghi Chú</span>
                    <span className="text-[#94A3B8] font-normal normal-case tracking-normal">— Tùy chọn</span>
                  </label>
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Ghi chú thêm cho đơn hàng (giao giờ hành chính, gọi trước khi giao...)"
                    rows={2}
                    className={`${inputClass} resize-none`}
                  />
                </div>

              </div>
            </div>

            {/* Payment method */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-3">
                <div className="w-8 h-8 bg-[#0D9488]/10 rounded-lg flex items-center justify-center">
                  <CreditCard className="w-4 h-4 text-[#0D9488]" />
                </div>
                <h2 className="font-black text-[#0F172A]">Phương Thức Thanh Toán</h2>
              </div>
              <div className="p-6">
                <label className="flex items-center gap-4 p-4 border-2 border-[#0D9488] bg-[#0D9488]/5 rounded-xl cursor-pointer">
                  <input type="radio" checked readOnly className="w-4 h-4 accent-[#0D9488]" />
                  <div className="flex-1">
                    <p className="font-bold text-[#0F172A] text-sm">Thanh Toán Khi Nhận Hàng (COD)</p>
                    <p className="text-xs text-[#94A3B8] mt-0.5">Kiểm tra hàng trước, thanh toán sau</p>
                  </div>
                  <span className="text-2xl">💵</span>
                </label>
              </div>
            </div>

          </div>

          {/* ── RIGHT: ORDER SUMMARY ── */}
          <div className="w-full lg:w-[380px] flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden sticky top-6">

              <div className="bg-gradient-to-r from-[#0F172A] to-[#1E293B] px-6 py-4 flex items-center gap-3">
                <Package className="w-5 h-5 text-[#0D9488]" />
                <div>
                  <h2 className="text-white font-black">Đơn Hàng Của Bạn</h2>
                  <p className="text-[#94A3B8] text-xs">{selectedItems.length} sản phẩm</p>
                </div>
              </div>

              {/* Product list */}
              <div className="max-h-[280px] overflow-y-auto divide-y divide-gray-50 px-6 py-3">
                {selectedItems.map((item) => (
                  <div key={item.id} className="flex gap-3 py-3 items-center">
                    <div className="relative flex-shrink-0">
                      <img
                        src={item.mainImage || "/src/assets/image.png"}
                        alt={item.productName}
                        className="w-14 h-14 object-contain bg-[#F1F5F9] rounded-lg p-1"
                      />
                      <span className="absolute -top-1.5 -right-1.5 bg-[#0D9488] text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#0F172A] line-clamp-1">{item.productName}</p>
                      <p className="text-xs text-[#0D9488] font-bold mt-0.5">
                        {(item.productPrice * item.quantity).toLocaleString('vi-VN')}đ
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pricing */}
              <div className="px-6 py-4 border-t border-gray-100 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-[#64748B]">Tạm tính</span>
                  <span className="font-semibold text-[#0F172A]">{itemsTotal.toLocaleString('vi-VN')}đ</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#64748B]">Phí giao hàng</span>
                  {shippingFee === 0
                    ? <span className="font-semibold text-emerald-500">Miễn phí</span>
                    : <span className="font-semibold text-[#0F172A]">{shippingFee.toLocaleString('vi-VN')}đ</span>
                  }
                </div>
                <div className="flex justify-between items-end pt-3 border-t border-gray-100">
                  <span className="font-bold text-[#0F172A]">Tổng cộng</span>
                  <div className="text-right">
                    <p className="text-2xl font-black text-[#0D9488]">{finalTotalAmount.toLocaleString('vi-VN')}đ</p>
                    <p className="text-[10px] text-[#94A3B8]">Đã bao gồm VAT</p>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="px-6 pb-6 space-y-3">
                <button
                  onClick={handleCheckPriceChanges}
                  disabled={loading || !isFormValid}
                  className="group w-full bg-[#0D9488] hover:bg-[#0F766E] disabled:bg-gray-200 disabled:cursor-not-allowed text-white disabled:text-gray-400 font-bold py-4 rounded-xl transition-all duration-200 shadow-lg shadow-teal-900/20 hover:-translate-y-0.5 disabled:translate-y-0 disabled:shadow-none flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                      Đang xử lý...
                    </>
                  ) : (
                    <>
                      Đặt Hàng Ngay
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>

                {!isFormValid && (
                  <p className="text-center text-xs text-[#94A3B8]">
                    Vui lòng điền đầy đủ thông tin giao hàng
                  </p>
                )}

                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-gray-100 text-center">
                  {[
                    { icon: <Truck className="w-5 h-5" />, label: 'Miễn phí vận chuyển', sub: 'Đơn từ 500K' },
                    { icon: <Shield className="w-5 h-5" />, label: 'Bảo hành chính hãng', sub: 'Lên đến 24 tháng' },
                    { icon: <HeadphonesIcon className="w-5 h-5" />, label: 'Hỗ trợ 24/7', sub: 'Tư vấn tận tâm' },
                  ].map((t) => (
                    <div key={t.label} className="text-[10px] text-[#94A3B8] leading-relaxed">
                      <div className="text-base mb-1">{t.icon}</div>
                      <p className="whitespace-pre-line">{t.label}</p>
                    </div>
                  ))}
                </div>

                <p className="text-center text-[10px] text-[#CBD5E1] leading-relaxed">
                  Nhấn "Đặt Hàng Ngay" là bạn đồng ý với Điều Khoản & Điều Kiện của DNCam
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CheckOut;