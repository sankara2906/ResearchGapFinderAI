import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import { User, Bell, Shield, Cpu, LogOut, Check } from 'lucide-react';

export const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [successMsg, setSuccessMsg] = useState('');
  const [settings, setSettings] = useState({
    emailAlerts: true,
    weeklyReport: false,
    autoAnalyze: true,
  });

  const handleToggle = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    setSuccessMsg('Settings updated successfully.');
    setTimeout(() => setSuccessMsg(''), 2000);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Quota calculation details
  const quotaUsed = 12;
  const quotaTotal = 50;
  const quotaPercentage = (quotaUsed / quotaTotal) * 100;

  return (
    <main className="flex-grow p-8 max-w-4xl mx-auto overflow-y-auto text-left">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white">Account Workspace Settings</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Manage credentials, notification preferences, and API consumption quotas</p>
        </div>

        {successMsg && (
          <div className="mb-6 flex items-center gap-2 rounded-2xl bg-green-500/10 p-4 border border-green-500/20 text-xs font-semibold text-green-600 dark:text-green-400">
            <Check className="h-4 w-4 text-green-500" />
            <span>{successMsg}</span>
          </div>
        )}

        <div className="space-y-8">
          {/* User Profile Info Card */}
          <div className="glass-panel rounded-3xl p-8 border border-black/5 dark:border-white/5">
            <div className="flex items-center gap-4 border-b border-black/5 pb-6 mb-6 dark:border-white/5">
              <div className="h-14 w-14 rounded-full bg-blue-500/10 text-blue-600 flex items-center justify-center dark:bg-blue-500/20 dark:text-blue-400 font-extrabold text-xl">
                {user?.fullName?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div>
                <h3 className="font-extrabold text-lg text-slate-950 dark:text-white">{user?.fullName || 'Academic User'}</h3>
                <p className="text-xs text-slate-400">Verified Researcher Account</p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 text-sm">
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Email Address</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{user?.email || 'user@university.edu'}</span>
              </div>
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Role Type</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">Senior Academic Inspector</span>
              </div>
            </div>
          </div>

          {/* API Consumption Quota Card */}
          <div className="glass-panel rounded-3xl p-8 border border-black/5 dark:border-white/5">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-9 w-9 rounded-lg bg-blue-600/10 text-blue-600 flex items-center justify-center dark:bg-blue-500/20 dark:text-blue-400">
                <Cpu className="h-4.5 w-4.5" />
              </div>
              <h3 className="font-bold text-base text-slate-950 dark:text-white">API Quota Consumption</h3>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                <span>Monthly Paper Analysis Limits</span>
                <span>{quotaUsed} of {quotaTotal} papers</span>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden dark:bg-slate-800">
                <div
                  className="bg-blue-600 h-full rounded-full transition-all duration-300 shadow-md"
                  style={{ width: `${quotaPercentage}%` }}
                />
              </div>
              <p className="text-[10px] text-slate-400 mt-2">API key is managed via enterprise subscription context. Quotas reset automatically on the 1st of next month.</p>
            </div>
          </div>

          {/* Configuration Settings Card */}
          <div className="glass-panel rounded-3xl p-8 border border-black/5 dark:border-white/5">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-9 w-9 rounded-lg bg-blue-600/10 text-blue-600 flex items-center justify-center dark:bg-blue-500/20 dark:text-blue-400">
                <Bell className="h-4.5 w-4.5" />
              </div>
              <h3 className="font-bold text-base text-slate-950 dark:text-white">System Configuration</h3>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-slate-800 dark:text-slate-200">Email Alerts</div>
                  <div className="text-[10px] text-slate-400">Send notifications when analysis is complete</div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.emailAlerts}
                  onChange={() => handleToggle('emailAlerts')}
                  className="rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between border-t border-black/5 pt-4 dark:border-white/5">
                <div>
                  <div className="font-semibold text-slate-800 dark:text-slate-200">Weekly Summary Digests</div>
                  <div className="text-[10px] text-slate-400">Receive comprehensive weekly research gap briefs</div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.weeklyReport}
                  onChange={() => handleToggle('weeklyReport')}
                  className="rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="glass-panel rounded-3xl p-8 border border-red-500/10 bg-red-500/5 dark:border-red-500/15">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-9 w-9 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center">
                <Shield className="h-4.5 w-4.5" />
              </div>
              <h3 className="font-bold text-base text-red-600 dark:text-red-400">Danger Zone</h3>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">Sign Out of All Sessions</div>
                <div className="text-[10px] text-slate-400">Log out of this browser context instantly</div>
              </div>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-2xl bg-red-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-red-500/20 hover:bg-red-500 cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </main>
  );
};
