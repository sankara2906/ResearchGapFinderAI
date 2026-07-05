import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  FileUp, 
  Cpu, 
  History, 
  BookOpen, 
  Settings, 
  LogOut, 
  ChevronLeft, 
  ChevronRight,
  Sparkles,
  Search,
  FileText
} from 'lucide-react';

export const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(
    () => localStorage.getItem('sidebar-collapsed') === 'true'
  );

  useEffect(() => {
    localStorage.setItem('sidebar-collapsed', isCollapsed);
  }, [isCollapsed]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/upload', label: 'Upload Paper', icon: FileUp },
    { to: '/chat', label: 'AI Chat', icon: Cpu },
    { to: '/analysis?view=gaps', label: 'Research Gaps', icon: Search },
    { to: '/summaries', label: 'Summaries', icon: FileText },
    { to: '/reports', label: 'Reports', icon: BookOpen },
    { to: '/history', label: 'History', icon: History },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];


  return (
    <aside 
      className={`relative border-r border-black/5 bg-white/40 p-4 flex flex-col justify-between dark:border-white/5 dark:bg-slate-950/40 backdrop-blur-md min-h-screen transition-all duration-300 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Collapse Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute top-6 -right-3.5 z-50 flex h-7 w-7 items-center justify-center rounded-full border border-black/10 bg-white shadow-md hover:scale-105 hover:bg-slate-50 dark:border-white/10 dark:bg-slate-900 dark:hover:bg-slate-800 transition-all cursor-pointer"
        aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {isCollapsed ? (
          <ChevronRight className="h-4 w-4 text-slate-500 dark:text-slate-400" />
        ) : (
          <ChevronLeft className="h-4 w-4 text-slate-500 dark:text-slate-400" />
        )}
      </button>

      <div>
        {/* Brand Group */}
        <Link 
          to="/dashboard" 
          className={`mb-8 flex items-center ${isCollapsed ? 'justify-center' : 'gap-3 px-2'} pt-2 hover:brightness-110 hover:scale-[1.02] transition-all duration-200 cursor-pointer block`}
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 transition-all hover:scale-105 shadow-sm">
            <Sparkles className="h-5 w-5" />
          </div>
          {!isCollapsed && (
            <div className="animate-fade-in text-left">
              <div className="font-heading text-sm font-black text-slate-900 dark:text-white leading-none">
                Research Gap <span className="gradient-text-blue">AI</span>
              </div>
              <div className="text-[10px] text-slate-400 mt-1 uppercase tracking-wider font-bold">
                Workspace
              </div>
            </div>
          )}
        </Link>

        {/* Navigation Items */}
        <nav className="space-y-1.5 mt-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="relative group">
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center rounded-xl py-3 transition-all cursor-pointer ${
                      isCollapsed ? 'justify-center px-0' : 'gap-3.5 px-4.5'
                    } ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20 font-semibold dark:bg-indigo-650'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-blue-600 dark:text-slate-400 dark:hover:bg-slate-900/50 dark:hover:text-blue-400'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon className={`h-5 w-5 shrink-0 transition-transform group-hover:scale-105 ${isActive ? 'text-white' : ''}`} />
                      {!isCollapsed && (
                        <span className="text-sm tracking-wide animate-fade-in">{item.label}</span>
                      )}
                    </>
                  )}
                </NavLink>

                {/* Collapsed Tooltip fallback */}
                {isCollapsed && (
                  <div className="absolute left-22 top-1/2 -translate-y-1/2 scale-90 opacity-0 pointer-events-none group-hover:scale-100 group-hover:opacity-100 transition-all duration-200 z-50 bg-slate-900 text-white text-[11px] font-semibold py-1.5 px-3 rounded-lg shadow-md dark:bg-white dark:text-slate-950 uppercase tracking-wider whitespace-nowrap">
                    {item.label}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {/* User profile row at the bottom */}
      <div className="border-t border-black/5 dark:border-white/5 pt-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-md">
            S
          </div>
          {!isCollapsed && (
            <div className="animate-fade-in text-left">
              <div className="text-xs font-bold text-slate-900 dark:text-white leading-none">Sankar</div>
              <div className="text-[10px] text-slate-400 mt-1 font-semibold tracking-wide">Researcher</div>
            </div>
          )}
        </div>
        {!isCollapsed && (
          <button 
            onClick={handleLogout}
            className="text-slate-400 hover:text-red-500 transition-colors p-1 cursor-pointer"
            title="Sign Out"
          >
            <LogOut className="h-4.5 w-4.5" />
          </button>
        )}
      </div>
    </aside>
  );
};
export default Sidebar;
