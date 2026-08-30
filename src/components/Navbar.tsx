import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Role } from '../types';
import { 
  Wrench, ShieldCheck, User, Users, Gear, Bell, Check, 
  CaretDown, List, X, Globe, VideoCamera, Sparkle
} from '@phosphor-icons/react';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  onOpenReportModal?: () => void;
  onOpenCctvModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  currentView, 
  setCurrentView,
  onOpenReportModal,
  onOpenCctvModal
}) => {
  const { role, setRole, lang, setLang, t, currentUser, notifications, markNotificationRead } = useApp();
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const rolesList: { key: Role; labelEn: string; labelHa: string; icon: React.ReactNode }[] = [
    { key: 'customer', labelEn: 'Customer Portal', labelHa: 'Fannin Abokin Ciniki', icon: <User className="w-4 h-4 text-emerald-500" /> },
    { key: 'technician', labelEn: 'Technician Hub', labelHa: 'Fannin Injiniya / Mai Gyara', icon: <Wrench className="w-4 h-4 text-sky-500" /> },
    { key: 'admin', labelEn: 'Admin Command', labelHa: 'Dakin Gudanarwa (Admin)', icon: <Gear className="w-4 h-4 text-amber-500" /> },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentView('landing')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-sky-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <ShieldCheck className="w-6 h-6 text-white" weight="bold" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-emerald-400 bg-clip-text text-transparent">
                TechFix<span className="text-emerald-400">Hub</span>
              </span>
              <span className="hidden sm:block text-[10px] text-slate-400 uppercase tracking-widest font-mono">
                Nigeria Technical Grid
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => setCurrentView('landing')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                currentView === 'landing' ? 'bg-slate-800 text-white' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              {lang === 'ha' ? 'Babban Shafi' : 'Home'}
            </button>
            <button
              onClick={() => setCurrentView('customer')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                currentView === 'customer' ? 'bg-emerald-950/70 text-emerald-400 border border-emerald-800/60' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <User className="w-4 h-4" />
              {t('roleCustomer')}
            </button>
            <button
              onClick={() => setCurrentView('technician')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                currentView === 'technician' ? 'bg-sky-950/70 text-sky-400 border border-sky-800/60' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Wrench className="w-4 h-4" />
              {t('roleTechnician')}
            </button>
            <button
              onClick={() => setCurrentView('admin')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                currentView === 'admin' ? 'bg-amber-950/70 text-amber-400 border border-amber-800/60' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Gear className="w-4 h-4" />
              {t('roleAdmin')}
            </button>
          </nav>

          {/* Right Action Tools: Language, Notifications, Role Switcher */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Bilingual Switcher (Hausa / English) */}
            <div className="flex items-center bg-slate-800/80 rounded-lg p-0.5 border border-slate-700 text-xs font-semibold">
              <button
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded transition-all flex items-center gap-1 ${
                  lang === 'en' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
                title="Switch to English"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>EN</span>
              </button>
              <button
                onClick={() => setLang('ha')}
                className={`px-2.5 py-1 rounded transition-all flex items-center gap-1 ${
                  lang === 'ha' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
                title="Canza zuwa Harshen Hausa"
              >
                <span>HA (Ƙɗɓ)</span>
              </button>
            </div>

            {/* Notification Bell Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowNotifMenu(!showNotifMenu)}
                className="relative p-2 rounded-lg bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 transition-colors"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifMenu && (
                <div className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-2 z-50">
                  <div className="flex items-center justify-between px-3 py-2 border-b border-slate-800">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {lang === 'ha' ? 'Sanarwa' : 'Notifications'}
                    </span>
                    <span className="text-[10px] bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-800 font-mono">
                      {unreadCount} {lang === 'ha' ? 'sabbai' : 'new'}
                    </span>
                  </div>
                  <div className="max-h-64 overflow-y-auto divide-y divide-slate-800/50 mt-1">
                    {notifications.map(n => (
                      <div 
                        key={n.id} 
                        onClick={() => {
                          markNotificationRead(n.id);
                          if (n.linkToRequestId) setCurrentView('customer');
                          setShowNotifMenu(false);
                        }}
                        className={`p-2.5 rounded-lg cursor-pointer transition-colors ${
                          n.read ? 'opacity-60 hover:bg-slate-800/40' : 'bg-slate-800/70 hover:bg-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-semibold text-slate-200">
                          <span>{n.title}</span>
                          <span className="text-[10px] text-slate-500">{n.timestamp}</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1 leading-snug">{n.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Role Switcher Button */}
            <div className="relative">
              <button
                onClick={() => setShowRoleMenu(!showRoleMenu)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700/80 border border-slate-700 text-xs font-medium text-slate-200 transition-colors"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="capitalize">{t(`role${role.charAt(0).toUpperCase() + role.slice(1)}`)}</span>
                <CaretDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {showRoleMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-1.5 z-50">
                  <div className="px-3 py-1.5 text-[10px] uppercase tracking-wider font-semibold text-slate-400">
                    {t('switchRole')}
                  </div>
                  {rolesList.map(r => (
                    <button
                      key={r.key}
                      onClick={() => {
                        setRole(r.key);
                        setCurrentView(r.key);
                        setShowRoleMenu(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                        role === r.key ? 'bg-slate-800 text-emerald-400' : 'text-slate-300 hover:bg-slate-800/50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {r.icon}
                        <span>{lang === 'ha' ? r.labelHa : r.labelEn}</span>
                      </div>
                      {role === r.key && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                    </button>
                  ))}
                  <div className="border-t border-slate-800 mt-1 pt-1.5 px-3 py-1 text-[11px] text-slate-400">
                    <span className="text-slate-500">Active User:</span> {currentUser.name}
                  </div>
                </div>
              )}
            </div>

            {/* Quick Action Book CTA */}
            {onOpenReportModal && (
              <button
                onClick={onOpenReportModal}
                className="hidden lg:flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md shadow-emerald-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Sparkle className="w-3.5 h-3.5" weight="bold" />
                <span>{t('reportProblem')}</span>
              </button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-400 hover:text-white"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <List className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-4 space-y-2">
          <button
            onClick={() => { setCurrentView('landing'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${
              currentView === 'landing' ? 'bg-slate-800 text-white' : 'text-slate-300'
            }`}
          >
            {lang === 'ha' ? 'Babban Shafi (Home)' : 'Home'}
          </button>
          <button
            onClick={() => { setCurrentView('customer'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${
              currentView === 'customer' ? 'bg-emerald-950 text-emerald-400' : 'text-slate-300'
            }`}
          >
            {t('roleCustomer')}
          </button>
          <button
            onClick={() => { setCurrentView('technician'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${
              currentView === 'technician' ? 'bg-sky-950 text-sky-400' : 'text-slate-300'
            }`}
          >
            {t('roleTechnician')}
          </button>
          <button
            onClick={() => { setCurrentView('admin'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${
              currentView === 'admin' ? 'bg-amber-950 text-amber-400' : 'text-slate-300'
            }`}
          >
            {t('roleAdmin')}
          </button>

          <div className="pt-2 border-t border-slate-800 flex gap-2">
            {onOpenReportModal && (
              <button
                onClick={() => { onOpenReportModal(); setMobileMenuOpen(false); }}
                className="flex-1 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold text-center"
              >
                {t('reportProblem')}
              </button>
            )}
            {onOpenCctvModal && (
              <button
                onClick={() => { onOpenCctvModal(); setMobileMenuOpen(false); }}
                className="flex-1 py-2 rounded-lg bg-slate-800 text-sky-400 text-xs font-semibold text-center border border-sky-800"
              >
                {t('bookCctv')}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
