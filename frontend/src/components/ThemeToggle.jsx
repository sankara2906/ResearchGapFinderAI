import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';

export const ThemeToggle = () => {
  const location = useLocation();
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') || 'light'
  );

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.setAttribute('data-theme', 'light');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const isAuthPage = ['/login', '/register', '/forgot-password'].includes(location.pathname);
  if (isAuthPage) return null;

  return (
    <button
      onClick={toggleTheme}
      className="fixed bottom-8 right-8 z-50 flex h-[60px] w-[60px] items-center justify-center rounded-full border border-black/10 bg-white/50 shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 active:scale-95 dark:border-white/10 dark:bg-slate-950/50 cursor-pointer"
      aria-label="Toggle theme"
    >
      <div className={`transition-transform duration-500 ease-in-out ${theme === 'dark' ? 'rotate-180' : 'rotate-0'}`}>
        {theme === 'light' ? (
          <Sun className="h-6 w-6 text-yellow-600 transition-colors" />
        ) : (
          <Moon className="h-6 w-6 text-blue-400 transition-colors" />
        )}
      </div>
    </button>
  );
};
