import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Camera, Eye, EyeOff, ArrowRight, AlertCircle } from 'lucide-react';
import accountService, { type LoginUserDto } from '../../services/accountService';

const Login = () => {
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!loginId.trim() || !password.trim()) {
      setError('Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu!');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const item: LoginUserDto = {
        userNameOrEmailAddress: loginId.trim(), // Xóa khoảng trắng thừa 2 đầu
        password: password,
      };
      
      await accountService.loginUser(item);

      const inputLower = loginId.trim().toLowerCase();
      const isAdmin = inputLower === 'admin' ;

      if (isAdmin) {
        localStorage.setItem('isAdminAuthenticated', 'true');
        navigate('/admin');
      } else {
        localStorage.removeItem('isAdminAuthenticated');
        navigate('/');
      }

    } catch (err: any) {
      const errorMessage = err.response?.data?.error?.message || err.message || 'Đăng nhập thất bại, vui lòng thử lại!';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] flex">
      <div className="hidden lg:flex lg:w-1/2 bg-[#0F172A] relative overflow-hidden flex-col items-center justify-center p-16">
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
          <svg viewBox="0 0 600 600" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="300" cy="300" r="290" stroke="white" strokeWidth="1.5"/>
            <circle cx="300" cy="300" r="220" stroke="white" strokeWidth="1.5"/>
            <circle cx="300" cy="300" r="150" stroke="white" strokeWidth="1.5"/>
            <circle cx="300" cy="300" r="80"  stroke="white" strokeWidth="1.5"/>
            {[0,45,90,135,180,225,270,315].map((deg) => (
              <line key={deg} x1="300" y1="10" x2="300" y2="590"
                stroke="white" strokeWidth="0.8"
                transform={`rotate(${deg} 300 300)`}
              />
            ))}
          </svg>
        </div>

        <div className="absolute inset-0 bg-gradient-to-br from-[#0D9488]/20 via-transparent to-transparent" />

        <div className="relative z-10 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#0D9488]/20 rounded-2xl mb-8 ring-1 ring-[#0D9488]/40">
            <Camera className="w-10 h-10 text-[#0D9488]" />
          </div>
          <h1 className="text-5xl font-black text-white leading-tight mb-4">
            DN<span className="text-[#0D9488]">Cam</span>
          </h1>
          <p className="text-[#64748B] text-lg max-w-xs mx-auto leading-relaxed">
            Bắt trọn từng khoảnh khắc với những chiếc máy ảnh đỉnh cao.
          </p>

          <div className="flex justify-center gap-8 mt-12 pt-10 border-t border-white/10">
            {[
              { value: '2,400+', label: 'Sản phẩm' },
              { value: '98%',    label: 'Hài lòng' },
              { value: '12 năm', label: 'Kinh nghiệm' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="text-2xl font-black text-white">{value}</p>
                <p className="text-[#64748B] text-xs mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md">

          <div className="flex items-center gap-2 mb-10 lg:hidden">
            <Camera className="w-6 h-6 text-[#0D9488]" />
            <span className="text-xl font-black text-[#0F172A]">DN<span className="text-[#0D9488]">Cam</span></span>
          </div>

          <p className="text-[#0D9488] text-sm font-semibold tracking-widest uppercase mb-2">Chào mừng trở lại</p>
          <h2 className="text-4xl font-black text-[#0F172A] mb-2">Đăng Nhập</h2>
          <p className="text-[#64748B] mb-10">
            Chưa có tài khoản?{' '}
            <Link to="/register" className="text-[#0D9488] font-semibold hover:underline">
              Đăng ký ngay
            </Link>
          </p>

          {error && (
            <div className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6">
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-[#0F172A] text-sm font-semibold mb-2">
                Email / Tên đăng nhập
              </label>
              <input
                type="text" 
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
                placeholder="Nhập tên đăng nhập hoặc email" 
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/40 focus:border-[#0D9488] transition-all"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-[#0F172A] text-sm font-semibold">
                  Mật khẩu
                </label>
                <a href="#" className="text-[#0D9488] text-xs font-medium hover:underline">
                  Quên mật khẩu?
                </a>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 pr-12 bg-white border border-gray-200 rounded-xl text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/40 focus:border-[#0D9488] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#0F172A] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group w-full bg-[#0F172A] hover:bg-[#0D9488] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3.5 px-6 rounded-xl transition-all duration-200 shadow-lg shadow-slate-900/20 inline-flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                  </svg>
                  Đang đăng nhập...
                </>
              ) : (
                <>
                  Đăng Nhập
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

export default Login;