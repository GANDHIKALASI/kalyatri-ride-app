"use client";

import React from "react";
import { ShieldCheck, PhoneCall, KeyRound, Star, Lock } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

export const SafetyTrust: React.FC = () => {
  const safetyFeatures = [
    {
      title: "Mandatory 4-Digit OTP Verification",
      description: "No driver can start a trip without verifying your unique 4-digit OTP code, ensuring zero false trip starts.",
      icon: <KeyRound className="w-6 h-6 text-brand-orange" />,
    },
    {
      title: "One-Tap SOS Emergency Button",
      description: "Instant access to Bhubaneswar Police Control Room and direct broadcast to emergency contacts with live GPS coordinates.",
      icon: <PhoneCall className="w-6 h-6 text-red-500" />,
    },
    {
      title: "100% Verified Driver Partners",
      description: "Every driver submits Driving License, Vehicle RC, and Aadhaar background verification reviewed by KALYATRI Admins.",
      icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
    },
    {
      title: "Quality Rating Floor (< 3.5 Auto-Suspend)",
      description: "Drivers rated below 3.5 stars are automatically suspended from accepting rides to maintain Bhubaneswar's highest standards.",
      icon: <Star className="w-6 h-6 text-yellow-400" />,
    },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-950 border-t border-slate-900">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <div className="text-center max-w-3xl mx-auto flex flex-col gap-3">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 flex items-center justify-center gap-1.5">
            <Lock className="w-3.5 h-3.5" /> Safety & Trust First
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Built for Your <span className="text-gradient">Peace of Mind</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-light">
            Every feature in KALYATRI is engineered around safety, transparency, and accountability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {safetyFeatures.map((feat, idx) => (
            <GlassCard key={idx} hoverEffect className="flex gap-4 p-6 items-start">
              <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 shrink-0">
                {feat.icon}
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-display text-lg font-bold text-white">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed">
                  {feat.description}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};
