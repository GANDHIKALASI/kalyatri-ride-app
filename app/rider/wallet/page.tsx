"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuth } from "@/context/AuthContext";
import { formatCurrency, formatDate } from "@/lib/utils";
import { openRazorpayCheckout } from "@/lib/razorpay";
import { Wallet, Plus, ArrowUpRight, ArrowDownLeft, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function WalletPage() {
  const { user, topupWallet } = useAuth();
  const [topupAmount, setTopupAmount] = useState<number>(500);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleRazorpayTopup = async () => {
    if (!user || topupAmount < 50) return;
    setIsProcessing(true);
    setSuccessMsg(null);

    await openRazorpayCheckout({
      amount: topupAmount,
      userEmail: user.email,
      userName: user.name,
      userPhone: user.phone,
      onSuccess: (paymentId) => {
        topupWallet(topupAmount);
        setIsProcessing(false);
        setSuccessMsg(`Successfully added ${formatCurrency(topupAmount)}! Payment ID: ${paymentId}`);
      },
      onDismiss: () => {
        setIsProcessing(false);
      },
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-dark">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-3xl font-extrabold text-white">
            KALYATRI Wallet
          </h1>
          <p className="text-xs text-slate-400">
            Instant cashless ride payments across Bhubaneswar via Razorpay (UPI, GPay, PhonePe, Cards).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Left Balance & Quick Topup Card */}
          <div className="md:col-span-5 flex flex-col gap-5">
            <GlassCard glow className="bg-gradient-brand text-white flex flex-col gap-4 p-6 shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest font-semibold opacity-90">
                  Wallet Balance
                </span>
                <Wallet className="w-5 h-5 opacity-90" />
              </div>
              <span className="font-display text-4xl font-black">
                {formatCurrency(user?.wallet_balance || 0)}
              </span>
              <div className="flex items-center gap-1.5 text-[11px] opacity-90 pt-2 border-t border-white/20">
                <ShieldCheck className="w-4 h-4" /> 100% Encrypted & RBI Compliant
              </div>
            </GlassCard>

            <GlassCard className="flex flex-col gap-4 p-6 border-white/15">
              <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <Plus className="w-5 h-5 text-brand-orange" />
                Add Money (Razorpay)
              </h3>

              {successMsg && (
                <div className="p-3 bg-emerald-500/20 border border-emerald-500/40 rounded-xl text-xs text-emerald-300 font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  {successMsg}
                </div>
              )}

              <div className="grid grid-cols-3 gap-2">
                {[100, 200, 500].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setTopupAmount(amt)}
                    className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                      topupAmount === amt
                        ? "bg-brand-orange text-white border-brand-orange"
                        : "bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700"
                    }`}
                  >
                    +₹{amt}
                  </button>
                ))}
              </div>

              <Input
                label="Custom Amount (₹)"
                type="number"
                min={50}
                value={topupAmount}
                onChange={(e) => setTopupAmount(Number(e.target.value))}
              />

              <Button
                size="lg"
                isLoading={isProcessing}
                onClick={handleRazorpayTopup}
                className="w-full font-bold mt-1"
              >
                Top Up via Razorpay UPI / Cards
              </Button>
            </GlassCard>
          </div>

          {/* Right Transaction History Log */}
          <div className="md:col-span-7 flex flex-col gap-4">
            <h3 className="font-display text-lg font-bold text-white">
              Recent Transactions
            </h3>

            <div className="flex flex-col gap-3">
              <GlassCard className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
                    <ArrowDownLeft className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white">Razorpay Wallet Top-up</span>
                    <span className="text-[10px] text-slate-400">{formatDate("2026-08-16T12:00:00Z")}</span>
                  </div>
                </div>
                <span className="text-xs font-bold text-emerald-400">+₹500.00</span>
              </GlassCard>

              <GlassCard className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-red-500/10 text-red-400">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white">Ride Payment (Master Canteen $\rightarrow$ KIIT)</span>
                    <span className="text-[10px] text-slate-400">{formatDate("2026-08-15T15:30:00Z")}</span>
                  </div>
                </div>
                <span className="text-xs font-bold text-red-400">-₹110.00</span>
              </GlassCard>

              <GlassCard className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400">
                    <ArrowDownLeft className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white">Referral Reward Bonus</span>
                    <span className="text-[10px] text-slate-400">{formatDate("2026-08-10T10:00:00Z")}</span>
                  </div>
                </div>
                <span className="text-xs font-bold text-purple-400">+₹50.00</span>
              </GlassCard>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
