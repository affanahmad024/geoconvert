import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import {
  Menu,
  X,
  Globe2,
  ChevronDown,
  Settings,
  History,
  LogOut,
  LayoutDashboard,
} from "lucide-react";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setUserMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node))
        setUserMenuOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const navLinks = [
    { to: "/convert", label: "Convert" },
    { to: "/pricing", label: "Pricing" },
    { to: "/docs", label: "Documentation" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: "rgba(2,6,23,0.8)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(99,102,241,0.1)",
      }}
    >
      <nav
        className="container-max flex items-center justify-between h-16 px-6"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 text-white no-underline group"
          aria-label="GeoConvert Home"
        >
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #6366f1, #06b6d4)" }}
          >
            <Globe2 size={20} strokeWidth={2.5} />
          </div>
          <span className="text-xl font-bold tracking-tight">
            Geo<span className="gradient-text">Convert</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`btn-ghost ${isActive(link.to) ? "text-white bg-white/[0.06]" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated && user ? (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/[0.06] transition-colors cursor-pointer"
                aria-expanded={userMenuOpen}
                aria-haspopup="true"
                id="user-menu-btn"
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white"
                  style={{
                    background: "linear-gradient(135deg, #6366f1, #06b6d4)",
                  }}
                >
                  {(user.full_name ?? user.email).charAt(0).toUpperCase()}
                </div>
                <span className="text-sm font-medium text-surface-200">
                  {(user.full_name ?? user.email).split(" ")[0]}
                </span>
                <ChevronDown
                  size={14}
                  className={`text-surface-400 transition-transform ${userMenuOpen ? "rotate-180" : ""}`}
                />
              </button>
              {userMenuOpen && (
                <div
                  className="absolute right-0 top-full mt-2 w-56 py-2 rounded-xl shadow-2xl"
                  style={{
                    background: "rgba(30,41,59,0.95)",
                    backdropFilter: "blur(20px)",
                    border: "1px solid rgba(99,102,241,0.2)",
                  }}
                >
                  <div className="px-4 py-2 border-b border-surface-700/50">
                    <p className="text-sm font-medium text-white">
                      {user.name}
                    </p>
                    <p className="text-xs text-surface-400">{user.email}</p>
                    <span className="badge badge-primary mt-1">
                      {user.tier} plan
                    </span>
                  </div>
                  <div className="py-1">
                    <Link
                      to="/dashboard"
                      className="flex items-center gap-3 px-4 py-2 text-sm text-surface-300 hover:text-white hover:bg-white/[0.04] no-underline"
                    >
                      <LayoutDashboard size={16} /> Dashboard
                    </Link>
                    <Link
                      to="/dashboard/history"
                      className="flex items-center gap-3 px-4 py-2 text-sm text-surface-300 hover:text-white hover:bg-white/[0.04] no-underline"
                    >
                      <History size={16} /> History
                    </Link>
                    <Link
                      to="/settings"
                      className="flex items-center gap-3 px-4 py-2 text-sm text-surface-300 hover:text-white hover:bg-white/[0.04] no-underline"
                    >
                      <Settings size={16} /> Settings
                    </Link>
                  </div>
                  <div className="border-t border-surface-700/50 pt-1">
                    <button
                      onClick={logout}
                      className="flex items-center gap-3 w-full px-4 py-2 text-sm text-danger hover:bg-white/[0.04] cursor-pointer bg-transparent border-none"
                    >
                      <LogOut size={16} /> Log out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="btn-ghost">
                Log in
              </Link>
              <Link
                to="/register"
                className="btn-primary"
                style={{ padding: "8px 20px", fontSize: "0.875rem" }}
              >
                Sign Up Free
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 text-surface-300 hover:text-white cursor-pointer bg-transparent border-none"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          id="mobile-menu-toggle"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="md:hidden px-6 pb-6 space-y-1"
          style={{
            background: "rgba(2,6,23,0.95)",
            backdropFilter: "blur(20px)",
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`block py-3 px-4 rounded-lg text-sm font-medium no-underline ${isActive(link.to) ? "text-white bg-white/[0.06]" : "text-surface-300 hover:text-white"}`}
            >
              {link.label}
            </Link>
          ))}
          <hr className="border-surface-700/50 my-3" />
          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                className="block py-3 px-4 rounded-lg text-sm text-surface-300 hover:text-white no-underline"
              >
                Dashboard
              </Link>
              <Link
                to="/settings"
                className="block py-3 px-4 rounded-lg text-sm text-surface-300 hover:text-white no-underline"
              >
                Settings
              </Link>
              <button
                onClick={logout}
                className="block w-full text-left py-3 px-4 rounded-lg text-sm text-danger bg-transparent border-none cursor-pointer"
              >
                Log out
              </button>
            </>
          ) : (
            <div className="flex gap-3 pt-2">
              <Link
                to="/login"
                className="btn-secondary flex-1 text-center"
                style={{ padding: "10px" }}
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="btn-primary flex-1 text-center"
                style={{ padding: "10px" }}
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
