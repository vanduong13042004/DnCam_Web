import { Link } from 'react-router-dom';
import { Play, ArrowRight, Camera, Shield, Truck, HeadphonesIcon, Award, Target, Zap, ShieldCheck } from 'lucide-react';
import image1 from '../../assets/image.png';
import ProductList from './proroductPage/ProductList'; 

function Home() {
  return (
    <div className="bg-[#F8F7F4] min-h-screen">

      <section className="relative bg-[#0F172A] overflow-hidden min-h-[620px] flex items-center">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/3 w-[640px] h-[640px] opacity-10 pointer-events-none">
          <svg viewBox="0 0 640 640" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="320" cy="320" r="310" stroke="white" strokeWidth="1.5"/>
            <circle cx="320" cy="320" r="240" stroke="white" strokeWidth="1.5"/>
            <circle cx="320" cy="320" r="160" stroke="white" strokeWidth="1.5"/>
            <circle cx="320" cy="320" r="80"  stroke="white" strokeWidth="1.5"/>
            {[0,45,90,135,180,225,270,315].map((deg) => (
              <line key={deg} x1="320" y1="10" x2="320" y2="630" stroke="white" strokeWidth="0.8" transform={`rotate(${deg} 320 320)`} />
            ))}
          </svg>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/90 to-transparent z-0" />

        <div className="relative z-10 container mx-auto px-6 lg:px-16 py-20 flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2">
            <span className="inline-flex items-center gap-2 text-[#0D9488] text-sm font-semibold tracking-widest uppercase mb-5">
              <Camera className="w-4 h-4" /> Studio & Street Photography
            </span>
            <h1 className="text-5xl lg:text-7xl font-black leading-[1.05] text-white mb-6 tracking-tight">
              Bắt Trọn<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0D9488] to-[#34D399]">
                Từng Khoảnh Khắc
              </span>
            </h1>
            <p className="text-[#94A3B8] text-lg leading-relaxed mb-10 max-w-md">
              Máy ảnh chuyên nghiệp, ống kính tiên tiến — dành cho những ai muốn ghi lại thế giới đúng như cách nó hiện ra.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/shop" className="group inline-flex items-center gap-2 bg-[#0D9488] hover:bg-[#0F766E] text-white px-8 py-4 rounded-xl font-bold transition-all duration-200 shadow-lg shadow-teal-900/40">
                Khám Phá Ngay
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/shop" className="inline-flex items-center gap-2 border border-white/20 hover:border-white/50 text-white/80 hover:text-white px-8 py-4 rounded-xl font-medium transition-all duration-200 backdrop-blur-sm">
                <Play className="w-4 h-4 fill-current" /> Xem Demo
              </Link>
            </div>
          </div>

          <div className="w-full lg:w-1/2 relative">
            <div className="relative rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-2xl">
              <img src={image1} alt="Người cầm máy ảnh" className="w-full h-auto object-cover" />
              <div className="absolute inset-0 flex items-center justify-center bg-[#0F172A]/30">
                <button className="group bg-white/15 backdrop-blur-md p-5 rounded-full hover:bg-[#0D9488]/80 transition-all duration-300 ring-1 ring-white/30">
                  <Play className="w-10 h-10 text-white fill-white group-hover:scale-110 transition-transform" />
                </button>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 bg-[#F59E0B] text-[#0F172A] px-5 py-3 rounded-xl shadow-xl font-black text-sm">
              🏆 Best Seller 2026
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST BAR ── */}
      <section className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-6 lg:px-16 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: <Truck className="w-5 h-5" />,          label: 'Miễn phí vận chuyển', sub: 'Đơn từ 500K' },
              { icon: <Shield className="w-5 h-5" />,         label: 'Bảo hành chính hãng', sub: 'Lên đến 24 tháng' },
              { icon: <HeadphonesIcon className="w-5 h-5" />, label: 'Hỗ trợ 24/7',         sub: 'Tư vấn tận tâm' },
              { icon: <Award className="w-5 h-5" />,          label: 'Hàng chính hãng 100%', sub: 'Cam kết hoàn tiền' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3 justify-center md:justify-start">
                <div className="text-[#0D9488] shrink-0">{item.icon}</div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-[#0F172A]">{item.label}</p>
                  <p className="text-xs text-[#94A3B8]">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUCT LIST SECTION ── */}
      <section className="container mx-auto px-6 lg:px-16 py-20">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[#0D9488] text-sm font-semibold tracking-widest uppercase mb-2">Bộ Sưu Tập</p>
            <h2 className="text-4xl font-black text-[#0F172A] leading-tight">Sản Phẩm Mới Nhất</h2>
          </div>
          <Link to="/shop" className="hidden sm:inline-flex items-center gap-2 text-[#0F172A] font-semibold hover:text-[#0D9488] transition-colors">
            Xem tất cả <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <ProductList limit={8} />

        <div className="text-center mt-10 sm:hidden">
          <Link to="/shop" className="inline-flex items-center gap-2 border border-[#0F172A] text-[#0F172A] font-semibold px-6 py-3 rounded-xl hover:bg-[#0F172A] hover:text-white transition-all">
            Xem tất cả <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── FEATURE BANNER ── */}
      <section className="mx-6 lg:mx-16 mb-20 rounded-3xl overflow-hidden relative bg-[#0F172A]">
        <div className="relative z-10 px-10 py-16">
          <div className="grid md:grid-cols-3 gap-6 mb-14">
            {[
              { icon: <Target className="w-7 h-7 text-[#0D9488]" />, title: 'Chất Lượng Đỉnh Cao', desc: 'Chỉ phân phối máy ảnh chính hãng.' },
              { icon: <Zap className="w-7 h-7 text-[#0D9488]" />, title: 'Giao Hàng Siêu Tốc', desc: 'Nhận hàng nhanh chóng toàn quốc.' },
              { icon: <ShieldCheck className="w-7 h-7 text-[#0D9488]" />, title: 'Bảo Hành Toàn Diện', desc: 'Bảo hành chính hãng 24 tháng.' },
            ].map((item) => (
              <div key={item.title} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
                <div className="mb-4">{item.icon}</div>
                <h4 className="text-white font-bold text-lg mb-2">{item.title}</h4>
                <p className="text-[#94A3B8] text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;