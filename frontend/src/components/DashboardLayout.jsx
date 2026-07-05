import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { useAuth } from '../context/AuthContext';
import { Search, Bell, Settings, User, LogOut } from 'lucide-react';

export const DashboardLayout = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'Your paper consensus protocols analysis is ready.', time: '2 hours ago', unread: true },
    { id: 2, text: 'Gemini detected 4 critical gaps in Federated Learning.', time: '1 day ago', unread: false }
  ]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  useEffect(() => {
    const handleClose = () => {
      setShowNotifications(false);
      setShowUserDropdown(false);
    };
    window.addEventListener('click', handleClose);
    return () => window.removeEventListener('click', handleClose);
  }, []);

  const stopProp = (e) => e.stopPropagation();

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100 transition-colors duration-300 overflow-x-hidden">
      {/* Background patterns */}
      <div className="bg-mesh-glow" />
      <div className="dot-grid" />
      
      {/* Sidebar Component */}
      <Sidebar />

      {/* Main Container */}
      <div className="flex-grow flex flex-col min-w-0">
        
        {/* Top Shared Navbar */}
        <header className="h-[72px] border-b border-black/5 dark:border-white/5 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl flex items-center justify-between px-8 z-30 sticky top-0">
          {/* Search bar inside header */}
          <div className="relative w-64 max-w-xs hidden md:block">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </span>
            <input 
              type="text"
              placeholder="Search anything..."
              className="w-full bg-slate-150/50 dark:bg-slate-900/50 border border-black/5 dark:border-white/5 rounded-full py-1.5 pl-9 pr-4 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-900 dark:text-white"
            />
          </div>

          <div className="flex items-center gap-4">
            {/* Notification Bell */}
            <div className="relative" onClick={stopProp}>
              <button 
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowUserDropdown(false);
                }}
                className="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-900 border border-black/5 dark:border-white/5 hover:bg-slate-200/50 dark:hover:bg-slate-800 transition-all cursor-pointer relative"
              >
                <Bell className="h-5 w-5 text-slate-600 dark:text-slate-400" />
                {notifications.some(n => n.unread) && (
                  <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-3 w-80 rounded-2xl border border-black/5 bg-white p-4 shadow-xl backdrop-blur-2xl dark:border-white/5 dark:bg-slate-950 animate-fade-in z-50">
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-black/5 dark:border-white/5">
                    <span className="text-xs font-bold uppercase text-slate-400 tracking-wider">Notifications</span>
                    <button 
                      onClick={() => setNotifications(prev => prev.map(n => ({ ...n, unread: false })))}
                      className="text-[10px] text-blue-600 hover:underline dark:text-blue-400"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="space-y-3">
                    {notifications.map(n => (
                      <div key={n.id} className="text-xs text-left">
                        <div className="flex justify-between items-start">
                          <p className={`pr-4 leading-normal ${n.unread ? 'font-semibold text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>
                            {n.text}
                          </p>
                          {n.unread && <span className="h-1.5 w-1.5 rounded-full bg-blue-650 mt-1 shrink-0" />}
                        </div>
                        <span className="text-[9px] text-slate-400 mt-1 block">{n.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Settings Gear Toggle */}
            <button 
              onClick={() => navigate('/profile')}
              className="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-900 border border-black/5 dark:border-white/5 hover:bg-slate-200/50 dark:hover:bg-slate-800 transition-all cursor-pointer"
            >
              <Settings className="h-5 w-5 text-slate-655 dark:text-slate-400" />
            </button>

            {/* Profile Dropdown */}
            <div className="relative" onClick={stopProp}>
              <div 
                onClick={() => {
                  setShowUserDropdown(!showUserDropdown);
                  setShowNotifications(false);
                }}
                className="h-9 w-9 rounded-full bg-gradient-to-tr from-indigo-600 to-indigo-500 text-white flex items-center justify-center font-bold text-sm tracking-wide shadow-md border border-indigo-500/20 cursor-pointer hover:scale-105 transition-all"
              >
                {user?.fullName?.charAt(0) || 'S'}
              </div>

              {showUserDropdown && (
                <div className="absolute right-0 mt-3 w-56 rounded-2xl border border-black/5 bg-white p-2 shadow-xl backdrop-blur-2xl dark:border-white/5 dark:bg-slate-950 animate-fade-in z-50">
                  <div className="px-3.5 py-3 border-b border-black/5 dark:border-white/5">
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">{user?.fullName || 'Sankar'}</p>
                    <p className="text-[10px] text-slate-450 dark:text-slate-400 truncate mt-0.5">{user?.email || 'demo@researchgap.ai'}</p>
                  </div>
                  <div className="p-1 space-y-0.5">
                    <button 
                      onClick={() => { navigate('/profile'); setShowUserDropdown(false); }}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50 hover:text-blue-600 dark:text-slate-350 dark:hover:bg-slate-900 dark:hover:text-blue-400 transition-all cursor-pointer"
                    >
                      <User className="h-4 w-4" />
                      View Profile
                    </button>
                    <button 
                      onClick={() => { navigate('/profile'); setShowUserDropdown(false); }}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50 hover:text-blue-600 dark:text-slate-350 dark:hover:bg-slate-900 dark:hover:text-blue-400 transition-all cursor-pointer"
                    >
                      <Settings className="h-4 w-4" />
                      Account Settings
                    </button>
                    <button 
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs text-red-500 hover:bg-red-500/5 transition-all cursor-pointer"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Dynamic Nested Route Content */}
        <div className="flex-grow flex flex-col min-h-0 overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
