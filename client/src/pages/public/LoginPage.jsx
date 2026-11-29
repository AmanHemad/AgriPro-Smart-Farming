import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, ArrowUpRight, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('farmer.demo@agripro.org');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    const res = await login(email, password);
    setLoading(false);

    if (res.success) {
      navigate('/dashboard');
    } else {
      setErrorMessage(res.error || 'Invalid email or password.');
    }
  };

  const handleDemoFill = () => {
    setEmail('farmer.demo@agripro.org');
    setPassword('password123');
  };

  return (
    <div className="bg-agri-950 text-white min-h-screen flex items-center justify-center py-24 px-4 sm:px-8 selection:bg-neon-500 selection:text-agri-950">
      <div className="max-w-md w-full space-y-6">
        <div className="text-center space-y-2">
          <span className="text-2xl font-black tracking-wider text-white uppercase block">
            AGRI<span className="text-neon-500">PRO</span>
          </span>
          <h2 className="text-3xl font-black uppercase text-white tracking-tight">
            SIGN IN TO PORTAL
          </h2>
          <p className="text-xs text-white/60">
            Access your personalized crop advisory & farm monitoring portal
          </p>
        </div>

        {errorMessage && (
          <div className="bg-rose-500/10 border border-rose-500/30 rounded-2xl p-4 flex items-start gap-2.5 text-xs text-rose-300">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold block">Authentication Error</span>
              {errorMessage}
            </div>
          </div>
        )}

        <div className="bg-agri-900 border border-white/15 rounded-3xl p-8 shadow-2xl space-y-5">
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-white/80 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-black/40 border border-white/15 text-white text-sm focus:outline-none focus:border-neon-500 placeholder-white/30"
                  placeholder="farmer@example.com"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-white/80">
                  Password
                </label>
                <span className="text-xs text-white/40 cursor-not-allowed">Forgot password?</span>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-black/40 border border-white/15 text-white text-sm focus:outline-none focus:border-neon-500 placeholder-white/30"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-neon-500 hover:bg-neon-400 text-agri-950 font-extrabold text-sm transition-all shadow-xl active:scale-95 disabled:opacity-50"
            >
              <span>{loading ? 'Authenticating...' : 'Sign In to Portal'}</span>
              <ArrowUpRight className="w-4 h-4 stroke-[3]" />
            </button>
          </form>

          <div className="pt-4 border-t border-white/10 text-center text-xs text-white/60">
            Don't have an account yet?{' '}
            <Link to="/register" className="font-bold text-neon-400 hover:underline">
              Register as Farmer
            </Link>
          </div>
        </div>

        <div className="text-center text-[11px] text-white/40 flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-neon-400" />
          Secured with JWT and Bcrypt authentication on MongoDB Atlas
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
