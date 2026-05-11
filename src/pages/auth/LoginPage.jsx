import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Box, Eye, EyeOff, ArrowRight } from 'lucide-react';
import SocialButton from '../../components/auth/SocialButton';
import { useAuth }  from '../../context/AuthContext';
import { ROUTES }   from '../../utils/routes';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email,        setEmail]        = useState('');
  const [password,     setPassword]     = useState('');
  const [error,        setError]        = useState('');
  const { login } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();
  // Redirect back to the page the user tried to visit before being sent to login
  const from = location.state?.from?.pathname ?? ROUTES.DASHBOARD;

  const handleLogin = () => {
    if (!email || !password) { setError('Please enter email and password.'); return; }
    login({ name: 'Kevin Gilbert', email });
    navigate(from, { replace: true });
  };

  const handleKeyDown = (e) => { if (e.key === 'Enter') handleLogin(); };

  return (
    <div className="bg-[#F8F9FC] min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="flex items-center gap-2 mb-8">
        <Box size={28} className="text-blue-500" />
        <span className="font-bold text-2xl text-gray-900">Raple</span>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex w-full max-w-2xl">
        <div className="w-80 flex-shrink-0 hidden sm:block bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-800 relative">
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8">
            <Box size={56} className="text-white/20" />
            <p className="text-white/40 text-sm text-center font-medium">Welcome back to Raple</p>
          </div>
        </div>

        <div className="flex-1 p-8 sm:p-10">
          <h1 className="text-xl font-bold text-gray-900 text-center mb-6">Login to your account</h1>

          {error && (
            <div className="mb-4 px-3 py-2.5 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1.5 block">Email</label>
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={e => { setEmail(e.target.value); setError(''); }}
                onKeyDown={handleKeyDown}
                className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400 w-full"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm font-medium text-gray-700">Password</label>
                <button
                  type="button"
                  onClick={() => navigate(ROUTES.REGISTER)}
                  className="text-sm text-blue-500 hover:text-blue-600 font-medium transition-colors"
                >
                  Forget Password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError(''); }}
                  onKeyDown={handleKeyDown}
                  className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400 w-full pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                >
                  {showPassword
                    ? <EyeOff size={16} className="text-gray-400 hover:text-gray-600" />
                    : <Eye    size={16} className="text-gray-400 hover:text-gray-600" />}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogin}
              className="w-full bg-blue-500 text-white rounded-lg py-3 font-semibold text-sm hover:bg-blue-600 active:bg-blue-700 transition-colors flex items-center justify-center gap-2 mt-2"
            >
              Login <ArrowRight size={16} />
            </button>
          </div>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400 font-medium whitespace-nowrap">OR LOGIN WITH</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <SocialButton label="Google"   icon="google"   onClick={handleLogin} />
            <SocialButton label="Apple"    icon="apple"    onClick={handleLogin} />
            <SocialButton label="Facebook" icon="facebook" onClick={handleLogin} />
          </div>

          <p className="text-sm text-gray-500 text-center mt-6">
            Don't have account!{' '}
            <button
              type="button"
              onClick={() => navigate(ROUTES.REGISTER)}
              className="font-semibold text-gray-900 hover:text-blue-500 transition-colors"
            >
              Create Account
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
