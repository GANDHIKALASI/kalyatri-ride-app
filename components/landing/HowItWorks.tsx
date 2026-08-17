"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Cpu, ShieldCheck, Wallet } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Set Location & Destination",
      description: "Pick your Bhubaneswar landmark (Master Canteen, KIIT, Airport, AIIMS) or search any address with instant geocoding.",
      icon: <MapPin className="w-6 h-6 text-brand-orange" />,
    },
    {
      number: "02",
      title: "AI Dynamic Fare & Driver Match",
      description: "Our Python microservice calculates dynamic rates, evaluates Bhubaneswar traffic, and dispatches the nearest active driver.",
      icon: <Cpu className="w-6 h-6 text-brand-pink" />,
    },
    {
      number: "03",
      title: "Track, Share & Cashless Pay",
      description: "Track driver movement via Supabase Realtime, verify trip with 4-digit OTP, and pay via KALYATRI Wallet or Cash.",
      icon: <Wallet className="w-6 h-6 text-brand-purple" />,
    },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-brand-dark/95 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <div className="text-center max-w-3xl mx-auto flex flex-col gap-3">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
            Simple 3-Step Journey
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            How <span className="text-gradient">KALYATRI</span> Works
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-light">
            Engineered for seamless mobility across Bhubaneswar with zero friction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
            >
              <GlassCard hoverEffect className="h-full flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800">
                    {step.icon}
                  </div>
                  <span className="font-display text-3xl font-black text-slate-700">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white mt-2">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
                  {step.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
