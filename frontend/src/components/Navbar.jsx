import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Sparkles } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-black/5 bg-white/70 backdrop-blur-md dark:border-white/5 dark:bg-slate-950/70">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6 lg:px-8">

        {/* Logo */}
        <Link to="/dashboard" className="flex items-center gap-3 hover:brightness-110 hover:scale-[1.02] transition-all duration-200 cursor-pointer">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400">
            <Sparkles className="h-5 w-5" />
          </div>

          <div>
            <div className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              Research Gap Finder{" "}
              <span className="text-blue-500">AI</span>
            </div>

            <div className="text-[10px] text-slate-500 dark:text-slate-400">
              AI Powered Research Platform
            </div>
          </div>
        </Link>

        {/* Buttons */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/dashboard")}
            className="rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-500 cursor-pointer"
          >
            Get Started
          </button>
        </div>

      </div>
    </header>
  );
};

export default Navbar;