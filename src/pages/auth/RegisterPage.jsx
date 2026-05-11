import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Eye, EyeOff, ArrowRight } from 'lucide-react';
import SocialButton from '../../components/auth/SocialButton';
import { useAuth }  from '../../context/AuthContext';
import { ROUTES }   from '../../utils/routes';

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm,  setShowConfirm]  = useState(false);
  const [name,         setName]         = useState('');
  const [email,        setEmail]        = useState('');
  const [password,     setPassword]     = useState('');
  const [confirm,      setConfirm]      = useState('');
  const [error,        setError]        = useState('');
  const { login } = useAuth();
  const navigate  = useNavigate();

  const handleRegister = () => {
    if (!name || !email || !password) { setError('All fields are required.'); return; }
    if (password !== confirm)         { setError('Passwords do not match.'); return; }
    login({ name, email });
    navigate(ROUTES.DASHBOARD);
  };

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
            <p className="text-white/40 text-sm text-center font-medium">Join Raple today</p>
          </div>
        </div>

        <div className="flex-1 p-8 sm:p-10">
          <h1 className="text-xl font-bold text-gray-900 text-center mb-6">Create account in Raple</h1>

          {error && (
            <div className="mb-4 px-3 py-2.5 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Name</label>
                <input
                  type="text"
                  placeholder="Full name"
                  value={name}
                  onChange={e => { setName(e.target.value); setError(''); }}
                  className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400 w-full"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Email</label>
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setError(''); }}
                  className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400 w-full"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-1.5 block">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError(''); }}
                  className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400 w-full pr-10"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors">
                  {showPassword ? <EyeOff size={16} className="text-gray-400" /> : <Eye size={16} className="text-gray-400" />}
                </button>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-1.5 block">Confirm Password</label>
              <div className="relative">
                <input
                  type={showConfirm ? 'text' : 'password'}
                  placeholder="Confirm password"
                  value={confirm}
                  onChange={e => { setConfirm(e.target.value); setError(''); }}
                  className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400 w-full pr-10"
                />
                <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors">
                  {showConfirm ? <EyeOff size={16} className="text-gray-400" /> : <Eye size={16} className="text-gray-400" />}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRegister}
              className="w-full bg-blue-500 text-white rounded-lg py-3 font-semibold text-sm hover:bg-blue-600 active:bg-blue-700 transition-colors flex items-center justify-center gap-2 mt-2"
            >
              Create Account <ArrowRight size={16} />
            </button>
          </div>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400 font-medium whitespace-nowrap">OR SIGN UP WITH</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <SocialButton label="Google"   icon="google"   onClick={handleRegister} />
            <SocialButton label="Apple"    icon="apple"    onClick={handleRegister} />
            <SocialButton label="Facebook" icon="facebook" onClick={handleRegister} />
          </div>

          <p className="text-sm text-gray-500 text-center mt-6">
            Already have account!{' '}
            <button
              type="button"
              onClick={() => navigate(ROUTES.LOGIN)}
              className="font-semibold text-gray-900 hover:text-blue-500 transition-colors"
            >
              Log In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
