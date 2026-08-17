"use client";

import React from "react";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { GlassCard } from "@/components/ui/GlassCard";
import { formatCurrency } from "@/lib/utils";
import { DollarSign, TrendingUp, Calendar, Award, Star, ShieldCheck } from "lucide-react";

export default function DriverEarningsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-brand-dark">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-3xl font-extrabold text-white">
            Driver Partner Earnings
          </h1>
          <p className="text-xs text-slate-400">
            Real-time daily, weekly, and monthly payouts for Bhubaneswar driver partners.
          </p>
        </div>

        {/* Metrics Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <GlassCard glow className="bg-gradient-brand text-white flex flex-col gap-3 p-6">
            <span className="text-xs uppercase font-semibold opacity-90">Today's Total</span>
            <span className="font-display text-3xl font-black">{formatCurrency(1450.0)}</span>
            <span className="text-[11px] opacity-90">12 Completed Rides</span>
          </GlassCard>

          <GlassCard className="flex flex-col gap-3 p-6">
            <span className="text-xs uppercase font-semibold text-slate-400">This Week (Aug 11 - Aug 17)</span>
            <span className="font-display text-3xl font-black text-white">{formatCurrency(9820.0)}</span>
            <span className="text-[11px] text-emerald-400 font-semibold">+18% vs last week</span>
          </GlassCard>

          <GlassCard className="flex flex-col gap-3 p-6">
            <span className="text-xs uppercase font-semibold text-slate-400">This Month</span>
            <span className="font-display text-3xl font-black text-white">{formatCurrency(38400.0)}</span>
            <span className="text-[11px] text-brand-orange font-semibold">284 Total Trips</span>
          </GlassCard>
        </div>

        {/* Performance & Rating status */}
        <GlassCard className="flex flex-col gap-4 p-6">
          <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-400" />
            Quality Rating & Performance Status
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-slate-400">Current Rating:</span>
                <span className="text-lg font-black text-yellow-400 flex items-center gap-1">
                  4.85 <Star className="w-4 h-4 fill-yellow-400" />
                </span>
              </div>
              <span className="text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full font-bold border border-emerald-500/30">
                EXCELLENT
              </span>
            </div>

            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-slate-400">Auto-Suspend Threshold:</span>
                <span className="text-sm font-bold text-white">3.50 Stars</span>
              </div>
              <span className="text-slate-400 text-[10px]">Active Status Protected</span>
            </div>
          </div>
        </GlassCard>
      </main>

      <Footer />
    </div>
  );
}
