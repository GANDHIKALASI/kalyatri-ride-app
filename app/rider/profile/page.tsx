"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuth } from "@/context/AuthContext";
import { User, Mail, Phone, Gift, MapPin, Copy, Check } from "lucide-react";

export default function ProfilePage() {
  const { user } = useAuth();
  const [copied, setCopied] = useState(false);
  const [homeAddress, setHomeAddress] = useState("Patia Square, Bhubaneswar");
  const [workAddress, setWorkAddress] = useState("Infocity IT Park, Bhubaneswar");

  const handleCopyReferral = () => {
    if (user?.referral_code) {
      navigator.clipboard.writeText(user.referral_code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-dark">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-3xl font-extrabold text-white">
            User Profile & Saved Places
          </h1>
          <p className="text-xs text-slate-400">
            Manage your personal profile details, referral earnings, and quick saved addresses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Profile Card */}
          <div className="md:col-span-6 flex flex-col gap-5">
            <GlassCard className="flex flex-col gap-4 p-6">
              <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-brand flex items-center justify-center text-white text-xl font-bold">
                  {user?.name?.charAt(0) || "U"}
                </div>
                <div className="flex flex-col">
                  <h3 className="font-display text-lg font-bold text-white">{user?.name}</h3>
                  <span className="text-xs text-brand-orange capitalize font-semibold">{user?.role}</span>
                </div>
              </div>

              <Input label="Full Name" value={user?.name || ""} readOnly leftIcon={<User className="w-4 h-4" />} />
              <Input label="Email" value={user?.email || ""} readOnly leftIcon={<Mail className="w-4 h-4" />} />
              <Input label="Phone" value={user?.phone || ""} readOnly leftIcon={<Phone className="w-4 h-4" />} />
            </GlassCard>
          </div>

          {/* Referral & Saved Places */}
          <div className="md:col-span-6 flex flex-col gap-5">
            {/* Referral Card */}
            <GlassCard glow className="flex flex-col gap-3 p-6 border-brand-pink/30">
              <div className="flex items-center gap-2">
                <Gift className="w-5 h-5 text-brand-pink" />
                <h3 className="font-display text-base font-bold text-white">
                  Refer & Earn ₹50 Wallet Credit
                </h3>
              </div>
              <p className="text-xs text-slate-300 font-light">
                Share your unique code with friends in Bhubaneswar. When they complete their first ride, you both get ₹50!
              </p>
              <div className="flex items-center gap-2 pt-2">
                <input
                  type="text"
                  readOnly
                  value={user?.referral_code || "KALYA-SR101"}
                  className="flex-1 glass-input rounded-xl px-3 py-2 text-xs font-mono font-bold text-brand-orange text-center"
                />
                <Button size="sm" onClick={handleCopyReferral} className="shrink-0 font-bold">
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
            </GlassCard>

            {/* Saved Addresses */}
            <GlassCard className="flex flex-col gap-4 p-6">
              <h3 className="font-display text-base font-bold text-white flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-orange" />
                Saved Places
              </h3>

              <Input
                label="Home Address"
                value={homeAddress}
                onChange={(e) => setHomeAddress(e.target.value)}
                placeholder="Home location in Bhubaneswar"
              />

              <Input
                label="Work Address"
                value={workAddress}
                onChange={(e) => setWorkAddress(e.target.value)}
                placeholder="Work location in Bhubaneswar"
              />
            </GlassCard>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
