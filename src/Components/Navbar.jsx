import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useProfile } from "../Store/profile";
import { useTheme } from "../Store/theme";
import { useBroadcast } from "./useBroadcast";

export const Navbar = () => {
  const name = useProfile((s) => s.profile.name);
  const jobTitle = useProfile((s) => s.profile.jobTitle);
  const theme = useTheme((s) => s.theme);
  const toggleTheme = useTheme((s) => s.toggleTheme);
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", path: "/", icon: "⌂" },
    { name: "Projects", path: "/projects", icon: "▦" },
    { name: "Profile", path: "/profile", icon: "◉" },
  ];

  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
      isActive
        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
        : "text-slate-500 hover:bg-white hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-700/70 dark:hover:text-white"
    }`;







    //
  const send = useBroadcast('auth', (msg) => {
    if (msg === 'LOGOUT') {
      window.location.href = '/login';
    }
  });
  const handleLogout = () => {  
    send('LOGOUT');
    window.location.href = '/login'; 
  };

    //
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 px-4 py-3 shadow-sm backdrop-blur-xl transition-colors duration-300 dark:border-slate-700/50 dark:bg-[#0f172a]/95 dark:shadow-xl dark:shadow-black/10 sm:px-6 sm:py-4">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-xl font-bold text-white shadow-lg shadow-indigo-500/30">
            N
          </div>
          <div className="min-w-0">
            <h1 className="text-lg font-bold tracking-wide text-slate-900 dark:text-white sm:text-xl">Nexora</h1>
            <p className="hidden text-[10px] font-medium tracking-[2px] text-slate-500 dark:text-slate-400 min-[400px]:block">
              CLIENT DASHBOARD
            </p>
          </div>
        </Link>

        <ul className="hidden items-center gap-2 rounded-2xl border border-slate-200 bg-slate-100 p-1.5 dark:border-slate-700/50 dark:bg-slate-800/60 md:flex">
          {links.map((link) => (
            <li key={link.path}>
              <NavLink to={link.path} end={link.path === "/"} className={linkClass}>
                <span>{link.icon}</span>
                {link.name}
              </NavLink>
            </li>
          ))}
          <li>
          
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium text-slate-500 transition hover:bg-white hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-700/70 dark:hover:text-white"
            >
              ⎋ Logout
            </button>
          </li>
        
        </ul>

        <div className="flex min-w-0 shrink items-center gap-1 sm:gap-4">
          <button
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="shrink-0 rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <div className="hidden h-8 w-px bg-slate-200 dark:bg-slate-700 sm:block" />

          <Link to="/profile" className="flex min-w-0 items-center gap-2 rounded-xl p-1.5 transition hover:bg-slate-100 dark:hover:bg-slate-800 sm:gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold text-white sm:h-9 sm:w-9 sm:text-base">
              {(name || "A").slice(0, 1).toUpperCase()}
            </div>
            <div className="min-w-0 text-left">
              <p className="max-w-[72px] truncate text-xs font-semibold text-slate-900 dark:text-white min-[400px]:max-w-[110px] sm:max-w-[160px] sm:text-sm lg:max-w-none">
                {name || "Admin"}
              </p>
              <p className="max-w-[72px] truncate text-[10px] text-slate-500 dark:text-slate-400 min-[400px]:max-w-[110px] sm:max-w-[160px] sm:text-xs lg:max-w-none">
                {jobTitle || "Administrator"}
              </p>
            </div>
          </Link>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="shrink-0 rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white md:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="mt-3 space-y-1 rounded-2xl border border-slate-200 bg-slate-100 p-2 dark:border-slate-700/50 dark:bg-slate-800/60 md:hidden">
          {links.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                end={link.path === "/"}
                onClick={() => setOpen(false)}
                className={linkClass}
              >
                <span>{link.icon}</span>
                {link.name}
              </NavLink>
            </li>
          ))}
          <li>
            <button
              onClick={() => {
                handleLogout();
                setOpen(false);
              }}
              className="flex w-full items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium text-slate-500 transition hover:bg-white hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-700/70 dark:hover:text-white"
            >
              ⎋ Logout
            </button>
          </li>
        </ul>
      )}
    </header>
  );
};