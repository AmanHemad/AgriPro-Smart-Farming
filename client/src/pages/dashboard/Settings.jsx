import React, { useState } from 'react';
import { Bell, Globe, Save, User, Phone, MapPin, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const Settings = () => {
  const { user } = useAuth();

  const [profileData, setProfileData] = useState({
    name: user?.name || 'Farmer Demo',
    phoneNumber: user?.phoneNumber || '+91 98765 43210',
    preferredLanguage: user?.preferredLanguage || 'en',
    district: user?.location?.district || 'Eluru',
    state: user?.location?.state || 'Andhra Pradesh',
  });

  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      await api.patch('/auth/update-profile', {
        name: profileData.name,
        phoneNumber: profileData.phoneNumber,
        preferredLanguage: profileData.preferredLanguage,
        location: {
          district: profileData.district,
          state: profileData.state,
        },
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to update profile settings.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black uppercase text-white tracking-tight">
            User Profile & Preferences
          </h1>
          <p className="text-xs text-white/60">
            Manage your personal profile, notification channels, and regional language preferences.
          </p>
        </div>
        {saved && (
          <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-neon-500/10 text-neon-400 text-xs font-bold border border-neon-500/30">
            <CheckCircle className="w-4 h-4" />
            Profile updated in MongoDB Atlas
          </div>
        )}
      </div>

      {errorMsg && (
        <div className="bg-rose-500/10 border border-rose-500/30 rounded-2xl p-4 flex items-start gap-2.5 text-xs text-rose-300">
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleProfileUpdate} className="space-y-6">
        {/* Personal Details */}
        <div className="bg-agri-900 rounded-3xl border border-white/10 p-8 shadow-2xl space-y-5">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-neon-400 flex items-center gap-2">
            <User className="w-4 h-4" />
            Farmer Profile Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-white/80 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                value={profileData.name}
                onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/15 text-white text-xs sm:text-sm focus:outline-none focus:border-neon-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/80 mb-1.5">
                Contact Phone Number
              </label>
              <input
                type="text"
                value={profileData.phoneNumber}
                onChange={(e) => setProfileData({ ...profileData, phoneNumber: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/15 text-white text-xs sm:text-sm focus:outline-none focus:border-neon-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-white/80 mb-1.5">
                District
              </label>
              <input
                type="text"
                value={profileData.district}
                onChange={(e) => setProfileData({ ...profileData, district: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/15 text-white text-xs sm:text-sm focus:outline-none focus:border-neon-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/80 mb-1.5">
                State
              </label>
              <input
                type="text"
                value={profileData.state}
                onChange={(e) => setProfileData({ ...profileData, state: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/15 text-white text-xs sm:text-sm focus:outline-none focus:border-neon-500"
              />
            </div>
          </div>
        </div>

        {/* Language & Advisory Preferences */}
        <div className="bg-agri-900 rounded-3xl border border-white/10 p-8 shadow-2xl space-y-5">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-neon-400 flex items-center gap-2">
            <Globe className="w-4 h-4" />
            Language & Regional Localization
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-white/80 mb-1.5">
                Preferred Advisory Language
              </label>
              <select
                value={profileData.preferredLanguage}
                onChange={(e) => setProfileData({ ...profileData, preferredLanguage: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/15 text-white text-xs sm:text-sm focus:outline-none focus:border-neon-500"
              >
                <option value="te" className="bg-agri-950 text-white">Telugu (తెలుగు)</option>
                <option value="hi" className="bg-agri-950 text-white">Hindi (हिन्दी)</option>
                <option value="en" className="bg-agri-950 text-white">English (Default)</option>
                <option value="ta" className="bg-agri-950 text-white">Tamil (தமிழ்)</option>
                <option value="mr" className="bg-agri-950 text-white">Marathi (मराठी)</option>
                <option value="kn" className="bg-agri-950 text-white">Kannada (ಕನ್ನಡ)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/80 mb-1.5">
                Account Role (RBAC)
              </label>
              <div className="px-4 py-3 rounded-2xl bg-black/20 border border-white/10 text-white/60 text-xs sm:text-sm">
                Role: <span className="text-neon-400 font-bold">{user?.role || 'Farmer'}</span> (Role-Based Authorization Active)
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-neon-500 hover:bg-neon-400 text-agri-950 font-extrabold text-xs shadow-xl transition-all active:scale-95 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{loading ? 'Saving Changes...' : 'Save Profile Changes'}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Settings;
