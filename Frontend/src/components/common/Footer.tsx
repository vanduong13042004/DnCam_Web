import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#0d1b2a] text-[#b0bec5] pt-16 pb-0 mt-auto border-t-[3px] border-[#2ec4a9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">

          {/* Brand */}
          <div>
            <div className="text-xl font-bold text-white mb-3 tracking-wide">
              DN<span className="text-[#2ec4a9]">Cam</span> Store
            </div>
            <p className="text-sm text-[#8fa5b2] leading-relaxed mb-6">
              Máy ảnh chuyên nghiệp, ống kính tiên tiến — dành cho những ai muốn ghi lại thế giới đúng như cách nó hiện ra.
            </p>
            <div className="flex gap-2">
              {['f', 'in'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-9 h-9 rounded-lg border border-[#1e3448] bg-[#152535] text-[#2ec4a9] flex items-center justify-center text-sm font-semibold hover:bg-[#2ec4a9] hover:text-[#0d1b2a] transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Sản phẩm */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-5">Sản Phẩm</h4>
            <ul className="flex flex-col gap-3">
              {['Máy ảnh', 'Ống kính', 'Phụ kiện', 'Túi & Ba lô', 'Hàng mới về'].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-sm text-[#8fa5b2] hover:text-[#2ec4a9] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hỗ trợ */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-5">Hỗ Trợ</h4>
            <ul className="flex flex-col gap-3">
              {['Về chúng tôi', 'Chính sách bảo hành', 'Đổi trả hàng', 'Hướng dẫn mua', 'Liên hệ'].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-sm text-[#8fa5b2] hover:text-[#2ec4a9] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#1e3448] py-5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-sm text-[#4a6070]">
            © 2026 <span className="text-[#2ec4a9]">DNCam Store</span>. Bảo lưu mọi quyền.
          </p>
          <div className="flex gap-3 flex-wrap justify-center">
            {['2,400+ Sản phẩm', '98% Hài lòng', '12 năm kinh nghiệm'].map((b) => (
              <span key={b} className="text-xs text-[#8fa5b2] border border-[#1e3448] rounded-full px-3 py-1">
                {b}
              </span>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;