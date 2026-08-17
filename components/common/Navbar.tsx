"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Car, Wallet, Shield, User, LogOut, Menu, X, Globe } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, language, setLanguage } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Rider App", href: "/rider" },
    { name: "Driver App", href: "/driver" },
    { name: "Admin Panel", href: "/admin" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full glass-panel border-b border-slate-800/80 bg-brand-dark/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-brand flex items-center justify-center text-white shadow-lg shadow-brand-orange/30 group-hover:scale-105 transition-transform duration-200">
              <Car className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-xl tracking-tight text-white group-hover:text-brand-orange transition-colors">
                KALYATRI
              </span>
              <span className="text-[9px] uppercase tracking-widest text-brand-orange font-semibold -mt-1">
                BHUBANESWAR
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-brand text-white shadow-md shadow-brand-orange/20"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language Toggle Stub */}
            <button
              onClick={() => setLanguage(language === "en" ? "or" : "en")}
              className="flex items-center gap-1.5 text-xs font-medium text-slate-300 bg-slate-800/60 border border-slate-700/80 px-2.5 py-1.5 rounded-xl hover:bg-slate-700/60 transition-colors"
              title="Toggle English / Odia"
            >
              <Globe className="w-3.5 h-3.5 text-brand-orange" />
              <span>{language === "en" ? "EN" : "OD (ଓଡ଼ିଆ)"}</span>
            </button>

            {user ? (
              <div className="flex items-center gap-3">
                {user.role === "rider" && (
                  <Link
                    href="/rider/wallet"
                    className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-emerald-500/20 transition-all"
                  >
                    <Wallet className="w-3.5 h-3.5" />
                    <span>{formatCurrency(user.wallet_balance)}</span>
                  </Link>
                )}

                <div className="flex items-center gap-2 bg-slate-900/90 border border-slate-800 p-1 pl-3 rounded-xl">
                  <div className="flex flex-col text-right">
                    <span className="text-xs font-bold text-white leading-tight">{user.name}</span>
                    <span className="text-[10px] text-brand-orange capitalize font-medium">{user.role}</span>
                  </div>
                  <button
                    onClick={logout}
                    className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-colors"
                    title="Logout"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => router.push("/auth/login")}
                >
                  Log In
                </Button>
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => router.push("/auth/signup")}
                >
                  Book Ride
                </Button>
              </div>
            )}
          </div>

          {/* Mobile menu trigger */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-300 hover:text-white p-2 rounded-xl bg-slate-900/80 border border-slate-800"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-panel border-t border-slate-800 px-4 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold ${
                pathname === link.href
                  ? "bg-gradient-brand text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
            <button
              onClick={() => setLanguage(language === "en" ? "or" : "en")}
              className="flex items-center gap-1.5 text-xs text-slate-300 bg-slate-800 px-3 py-2 rounded-xl"
            >
              <Globe className="w-4 h-4 text-brand-orange" />
              <span>Language: {language === "en" ? "English" : "Odia (ଓଡ଼ିଆ)"}</span>
            </button>
            {user && (
              <button
                onClick={() => {
                  logout();
                  setIsMobileMenuOpen(false);
                }}
                className="text-xs text-red-400 font-semibold px-3 py-2"
              >
                Log Out
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
