import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, User, Phone, MapPin, ArrowUpRight, AlertCircle, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: 'Suresh Patel',
    email: 'suresh.patel@farmer.in',
    phoneNumber: '+91 98765 43210',
    password: 'securePassword123',
    state: 'Andhra Pradesh',
    district: 'Eluru',
    farmSizeAcres: '3.5',
    primaryCrop: 'Rice / Paddy',
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    const res = await register({
      name: formData.name,
      email: formData.email,
      phoneNumber: formData.phoneNumber,
      password: formData.password,
      state: formData.state,
      district: formData.district,
      totalAreaAcres: formData.farmSizeAcres,
      primaryCrop: formData.primaryCrop,
    });

    setLoading(false);

    if (res.success) {
      navigate('/dashboard');
    } else {
      setErrorMessage(res.error || 'Registration failed. Please verify your details.');
    }
  };

  return (
    <div className="bg-agri-950 text-white min-h-screen flex items-center justify-center py-24 px-4 sm:px-8 selection:bg-neon-500 selection:text-agri-950">
      <div className="max-w-xl w-full space-y-6">
        <div className="text-center space-y-2">
          <span className="text-2xl font-black tracking-wider text-white uppercase block">
            AGRI<span className="text-neon-500">PRO</span>
          </span>
          <h2 className="text-3xl font-black uppercase text-white tracking-tight">
            REGISTER AS A FARMER
          </h2>
          <p className="text-xs text-white/60">
            Join AgriPro to access AI crop selection, pest warnings, and market intelligence
          </p>
        </div>

        {errorMessage && (
          <div className="bg-rose-500/10 border border-rose-500/30 rounded-2xl p-4 flex items-start gap-2.5 text-xs text-rose-300">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold block">Registration Error</span>
              {errorMessage}
            </div>
          </div>
        )}

        <div className="bg-agri-900 border border-white/15 rounded-3xl p-8 shadow-2xl space-y-5">
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1.5">
                  Farmer Full Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-black/40 border border-white/15 text-white text-sm focus:outline-none focus:border-neon-500 placeholder-white/30"
                    placeholder="e.g. Ramesh Kumar"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1.5">
                  Contact Number
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                    <Phone className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    required
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-black/40 border border-white/15 text-white text-sm focus:outline-none focus:border-neon-500 placeholder-white/30"
                    placeholder="+91 9876543210"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-black/40 border border-white/15 text-white text-sm focus:outline-none focus:border-neon-500 placeholder-white/30"
                    placeholder="farmer@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1.5">
                  Password (min. 6 characters)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-black/40 border border-white/15 text-white text-sm focus:outline-none focus:border-neon-500 placeholder-white/30"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10">
              <span className="block text-xs font-mono uppercase tracking-wider text-neon-400 mb-3">
                Farm Characteristics
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-white/80 mb-1.5">
                    District & State
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      required
                      value={`${formData.district}, ${formData.state}`}
                      onChange={(e) => {
                        const parts = e.target.value.split(',');
                        setFormData({
                          ...formData,
                          district: parts[0]?.trim() || '',
                          state: parts[1]?.trim() || formData.state,
                        });
                      }}
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-black/40 border border-white/15 text-white text-sm focus:outline-none focus:border-neon-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-white/80 mb-1.5">
                    Land Holding (Acres)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={formData.farmSizeAcres}
                    onChange={(e) => setFormData({ ...formData, farmSizeAcres: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/15 text-white text-sm focus:outline-none focus:border-neon-500"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-3 inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-neon-500 hover:bg-neon-400 text-agri-950 font-extrabold text-sm transition-all shadow-xl active:scale-95 disabled:opacity-50"
            >
              <span>{loading ? 'Creating Account & Farm Record...' : 'Complete Registration'}</span>
              <ArrowUpRight className="w-4 h-4 stroke-[3]" />
            </button>
          </form>

          <div className="pt-4 border-t border-white/10 text-center text-xs text-white/60">
            Already registered?{' '}
            <Link to="/login" className="font-bold text-neon-400 hover:underline">
              Sign In here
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

export default RegisterPage;
