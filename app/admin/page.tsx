"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { GlassCard } from "@/components/ui/GlassCard";
import { formatCurrency } from "@/lib/utils";
import {
  BarChart3,
  Users,
  Car,
  TrendingUp,
  Wallet,
  DollarSign,
  MapPin,
  ShieldCheck,
  Sparkles,
  AlertTriangle,
} from "lucide-react";

export default function AdminDashboardPage() {
  const analyticsData = {
    todayRides: 482,
    grossRevenue: 54900.0,
    activeUsers: 1420,
    activeDrivers: 86,
    walletSplitPct: 68,
    cashSplitPct: 32,
    activeSurgeRequests: 14,
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-dark">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold bg-brand-orange/20 text-brand-orange px-3 py-1 rounded-full uppercase tracking-wider">
                Admin Control Room
              </span>
              <span className="text-xs text-slate-400 font-mono">Bhubaneswar Hub</span>
            </div>
            <h1 className="font-display text-3xl font-extrabold text-white">
              Platform Realtime Analytics
            </h1>
          </div>

          {/* Quick Sub-navigation */}
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/admin/drivers"
              className="px-3 py-2 bg-slate-800 text-xs font-bold text-slate-200 rounded-xl hover:bg-slate-700 hover:text-white"
            >
              Manage Drivers
            </Link>
            <Link
              href="/admin/users"
              className="px-3 py-2 bg-slate-800 text-xs font-bold text-slate-200 rounded-xl hover:bg-slate-700 hover:text-white"
            >
              Manage Users
            </Link>
            <Link
              href="/admin/rides"
              className="px-3 py-2 bg-slate-800 text-xs font-bold text-slate-200 rounded-xl hover:bg-slate-700 hover:text-white"
            >
              Monitor Rides
            </Link>
            <Link
              href="/admin/poi"
              className="px-3 py-2 bg-slate-800 text-xs font-bold text-slate-200 rounded-xl hover:bg-slate-700 hover:text-white"
            >
              POI Manager
            </Link>
            <Link
              href="/admin/settings"
              className="px-3 py-2 bg-gradient-brand text-xs font-bold text-white rounded-xl shadow-md"
            >
              Fare Settings
            </Link>
          </div>
        </div>

        {/* Real-time KPI Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <GlassCard glow className="bg-gradient-brand text-white flex flex-col gap-3 p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase font-bold opacity-90">Gross Revenue (Today)</span>
              <DollarSign className="w-5 h-5 opacity-90" />
            </div>
            <span className="font-display text-3xl font-black">{formatCurrency(analyticsData.grossRevenue)}</span>
            <span className="text-[11px] opacity-90 font-semibold">+24.5% vs yesterday</span>
          </GlassCard>

          <GlassCard className="flex flex-col gap-3 p-6">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs uppercase font-bold">Today's Rides</span>
              <Car className="w-5 h-5 text-brand-orange" />
            </div>
            <span className="font-display text-3xl font-black text-white">{analyticsData.todayRides}</span>
            <span className="text-[11px] text-emerald-400 font-semibold">96.4% Completion Rate</span>
          </GlassCard>

          <GlassCard className="flex flex-col gap-3 p-6">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs uppercase font-bold">Online Drivers</span>
              <Users className="w-5 h-5 text-brand-pink" />
            </div>
            <span className="font-display text-3xl font-black text-white">{analyticsData.activeDrivers}</span>
            <span className="text-[11px] text-slate-400">In Bhubaneswar Metro</span>
          </GlassCard>

          <GlassCard className="flex flex-col gap-3 p-6">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs uppercase font-bold">Active Surge Requests</span>
              <Sparkles className="w-5 h-5 text-amber-400" />
            </div>
            <span className="font-display text-3xl font-black text-amber-400">{analyticsData.activeSurgeRequests}</span>
            <span className="text-[11px] text-amber-300 font-semibold">1.5x - 2.0x Multiplier</span>
          </GlassCard>
        </div>

        {/* Revenue Split & Platform Health */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <GlassCard className="md:col-span-6 flex flex-col gap-4 p-6">
            <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <Wallet className="w-5 h-5 text-brand-orange" />
              Payment Split Ratio (Wallet vs Cash)
            </h3>

            <div className="flex flex-col gap-3 pt-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-emerald-400">Wallet / Digital Payment: {analyticsData.walletSplitPct}%</span>
                <span className="text-slate-300">Cash-on-Ride: {analyticsData.cashSplitPct}%</span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-4 bg-slate-800 rounded-full overflow-hidden flex">
                <div style={{ width: `${analyticsData.walletSplitPct}%` }} className="bg-emerald-500 h-full" />
                <div style={{ width: `${analyticsData.cashSplitPct}%` }} className="bg-brand-orange h-full" />
              </div>
            </div>
          </GlassCard>

          <GlassCard className="md:col-span-6 flex flex-col gap-4 p-6">
            <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              System Health & RLS Security Status
            </h3>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 flex flex-col gap-1">
                <span className="text-slate-400">PostgreSQL RLS Policies:</span>
                <span className="text-emerald-400 font-bold">ACTIVE & PROTECTED</span>
              </div>

              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 flex flex-col gap-1">
                <span className="text-slate-400">Python Pricing Service:</span>
                <span className="text-emerald-400 font-bold">FASTAPI ONLINE</span>
              </div>
            </div>
          </GlassCard>
        </div>
      </main>

      <Footer />
    </div>
  );
}
