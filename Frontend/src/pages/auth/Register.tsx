import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Camera, Eye, EyeOff, ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react";
import accountService, { type RegisterUserDto } from "../../services/accountService";

const Register = () => {
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [emailAddress, setEmailaddress] = useState('');
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const passwordMatch = confirmPassword.length > 0 && password === confirmPassword;
  const passwordMismatch = confirmPassword.length > 0 && password !== confirmPassword;
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const handleRegister = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    setError('');
    if (!emailPattern.test(emailAddress.trim())) {
      setError('Email không đúng định dạng');
      return;
    }
    if (password !== confirmPassword) {
      setError('Mật khẩu không trùng khớp!');
      return;
    }
    if (password.length > 0 && password.length < 6) {
      setError('Mật khẩu phải có ít nhất 6 ký tự!');
      return;
    }
    if (!name || !surname || !emailAddress || !userName || !password) {
      setError('Vui lòng điền đầy đủ các trường!');
      return;
    }

    setLoading(true);
    try {
      const item: RegisterUserDto = { name, surname, emailAddress, userName, password };
      await accountService.registerUser(item);
      navigate('/login');
    } catch (err: any) {
      // 1. Lấy lỗi gốc từ Backend
      let errorMessage = err.response?.data?.error?.message || err.message || 'Đăng ký không thành công, vui lòng thử lại';

      // 2. Mẹo "Việt hóa" lỗi của Microsoft Identity
      if (errorMessage.includes("is already taken")) {
        if (errorMessage.includes("Email")) {
          errorMessage = "Email này đã được sử dụng. Vui lòng chọn email khác!";
        } else if (errorMessage.includes("User name")) {
          errorMessage = "Tên đăng nhập này đã tồn tại. Vui lòng chọn tên khác!";
        } else {
          errorMessage = "Thông tin đăng ký đã tồn tại trong hệ thống!";
        }
      }

      // 3. Hiển thị ra màn hình
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/40 focus:border-[#0D9488] transition-all";

  return (
    <div className="min-h-screen bg-[#F8F7F4] flex">

      <div className="hidden lg:flex lg:w-5/12 bg-[#0F172A] relative overflow-hidden flex-col items-center justify-center p-16">

        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
          <svg viewBox="0 0 600 600" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="300" cy="300" r="290" stroke="white" strokeWidth="1.5" />
            <circle cx="300" cy="300" r="220" stroke="white" strokeWidth="1.5" />
            <circle cx="300" cy="300" r="150" stroke="white" strokeWidth="1.5" />
            <circle cx="300" cy="300" r="80" stroke="white" strokeWidth="1.5" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line key={deg} x1="300" y1="10" x2="300" y2="590"
                stroke="white" strokeWidth="0.8"
                transform={`rotate(${deg} 300 300)`}
              />
            ))}
          </svg>
        </div>
        <div className="absolute inset-0  from-[#0D9488]/20 via-transparent to-transparent" />

        <div className="relative z-10 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#0D9488]/20 rounded-2xl mb-8 ring-1 ring-[#0D9488]/40">
            <Camera className="w-10 h-10 text-[#0D9488]" />
          </div>
          <h1 className="text-5xl font-black text-white leading-tight mb-4">
            DN<span className="text-[#0D9488]">Cam</span>
          </h1>
          <p className="text-[#64748B] text-lg max-w-xs mx-auto leading-relaxed">
            Tạo tài khoản để mua sắm, theo dõi đơn hàng và nhận ưu đãi độc quyền.
          </p>

          <div className="mt-12 pt-10 border-t border-white/10 space-y-4 text-left">
            {[
              'Giao hàng miễn phí cho đơn từ 500K',
              'Bảo hành chính hãng 12 tháng',
              'Đổi trả trong vòng 7 ngày',
            ].map((perk) => (
              <div key={perk} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0D9488] " />
                <p className="text-[#94A3B8] text-sm">{perk}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full lg:w-7/12 flex items-center justify-center px-6 py-12 overflow-y-auto">
        <div className="w-full max-w-lg">

          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <Camera className="w-6 h-6 text-[#0D9488]" />
            <span className="text-xl font-black text-[#0F172A]">DN<span className="text-[#0D9488]">Cam</span></span>
          </div>

          <p className="text-[#0D9488] text-sm font-semibold tracking-widest uppercase mb-2">Bắt đầu ngay hôm nay</p>
          <h2 className="text-4xl font-black text-[#0F172A] mb-2">Tạo Tài Khoản</h2>
          <p className="text-[#64748B] mb-8">
            Đã có tài khoản?{' '}
            <Link to="/login" className="text-[#0D9488] font-semibold hover:underline">
              Đăng nhập
            </Link>
          </p>

          {error && (
            <div className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6">
              <AlertCircle className="w-5 h-5  mt-0.5" />
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-5">

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[#0F172A] text-sm font-semibold mb-2">Tên</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Văn An"
                  required
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-[#0F172A] text-sm font-semibold mb-2">Họ</label>
                <input
                  type="text"
                  value={surname}
                  onChange={(e) => setSurname(e.target.value)}
                  placeholder="Nguyễn"
                  required
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="block text-[#0F172A] text-sm font-semibold mb-2">Tên đăng nhập</label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="nguyenvanan"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-[#0F172A] text-sm font-semibold mb-2">Email</label>
              <input
                type="email"
                value={emailAddress}
                onChange={(e) => setEmailaddress(e.target.value)}
                placeholder="example@dncam.com"
                required
                pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"
                title="Vui lòng nhập email hợp lệ, ví dụ: username@example.com"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-[#0F172A] text-sm font-semibold mb-2">Mật khẩu</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className={`${inputClass} pr-12`}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#0F172A] transition-colors">
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[#0F172A] text-sm font-semibold mb-2">Nhập lại mật khẩu</label>
              <div className="relative">
                <input
                  type={showConfirm ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className={`${inputClass} pr-12 ${passwordMismatch ? 'border-red-400 focus:ring-red-400/40 focus:border-red-400' : ''} ${passwordMatch ? 'border-[#0D9488] focus:ring-[#0D9488]/40' : ''}`}
                />
                <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#0F172A] transition-colors">
                  {showConfirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {passwordMismatch && (
                <p className="text-red-500 text-xs mt-1.5 font-medium">Mật khẩu không trùng khớp</p>
              )}
              {passwordMatch && (
                <p className="text-[#0D9488] text-xs mt-1.5 font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Mật khẩu trùng khớp
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group w-full bg-[#0F172A] hover:bg-[#0D9488] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3.5 px-6 rounded-xl transition-all duration-200 shadow-lg shadow-slate-900/20 inline-flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Đang tạo tài khoản...
                </>
              ) : (
                <>
                  Tạo Tài Khoản
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>

    </div>
  );
};

export default Register;