import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const PublicNavbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Added Dashboard directly in header nav links
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Features', path: '/features' },
    { name: 'Dashboard', path: '/dashboard' },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-4 sm:py-5 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left: Brand Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-xl sm:text-2xl font-black tracking-wider text-white uppercase drop-shadow-md">
            AGRI<span className="text-neon-500">PRO</span>
          </span>
        </Link>

        {/* Center: Floating Glassmorphic Pill Navigation Bar */}
        <nav className="hidden md:flex items-center bg-black/45 backdrop-blur-md rounded-full px-2 py-1.5 border border-white/10 shadow-2xl">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                isActive(link.path)
                  ? 'bg-neon-500 text-agri-950 shadow-md font-bold'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right: Contact Us Neon Pill Button with (↗) */}
        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 px-5 py-2 rounded-full bg-neon-500 hover:bg-neon-400 text-agri-950 font-bold text-xs sm:text-sm transition-all shadow-lg hover:shadow-neon-500/25 active:scale-95"
          >
            <span>Contact Us</span>
            <div className="w-5 h-5 rounded-full bg-agri-950 text-neon-500 flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </div>
          </Link>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full bg-black/50 backdrop-blur-md text-white border border-white/10"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 mx-auto max-w-sm bg-agri-900/95 backdrop-blur-xl border border-white/15 rounded-3xl p-5 shadow-2xl space-y-2 text-center animate-in fade-in zoom-in-95 duration-200">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-4 py-2.5 rounded-full text-sm font-semibold transition-all ${
                isActive(link.path)
                  ? 'bg-neon-500 text-agri-950 font-bold'
                  : 'text-white/80 hover:bg-white/10'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

export default PublicNavbar;
