"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Navigation, Sparkles, ShieldCheck, Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import { BHUBANESWAR_POIS } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export const HeroSection: React.FC = () => {
  const router = useRouter();
  const [pickup, setPickup] = useState("Master Canteen Square");
  const [drop, setDrop] = useState("KIIT University & Square");

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-16 px-4 sm:px-6 lg:px-8 bg-brand-dark">
      {/* Background Animated Gradient Parallax Orbs */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-brand-orange/20 rounded-full blur-[120px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-10 right-10 w-[30rem] h-[30rem] bg-brand-purple/25 rounded-full blur-[150px] pointer-events-none animate-float"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-brand-pink/15 rounded-full blur-[180px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Headline Story */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col gap-6"
        >
          <div className="inline-flex items-center gap-2 bg-slate-900/90 border border-slate-700/60 px-4 py-2 rounded-full w-fit text-xs font-semibold text-brand-orange shadow-lg shadow-brand-orange/10 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-brand-pink animate-spin" />
            <span>Redefining Urban Mobility in Bhubaneswar</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
            Ride Smart. <br />
            <span className="text-gradient">Ride KALYATRI.</span>
          </h1>

          <p className="text-slate-300 text-base sm:text-xl max-w-2xl leading-relaxed font-light">
            Bhubaneswar’s next-gen ride-hailing experience. Zero hidden fees, real-time dynamic pricing, verified drivers, and lightning-fast pickup across the Temple City.
          </p>

          {/* Key Metric Pills */}
          <div className="grid grid-cols-3 gap-4 pt-2 max-w-lg">
            <div className="glass-panel p-3.5 rounded-2xl border border-slate-800 flex flex-col gap-1">
              <span className="font-display text-2xl font-bold text-gradient">3.2 Min</span>
              <span className="text-[11px] text-slate-400 font-medium">Avg Bhubaneswar ETA</span>
            </div>
            <div className="glass-panel p-3.5 rounded-2xl border border-slate-800 flex flex-col gap-1">
              <span className="font-display text-2xl font-bold text-white">₹0</span>
              <span className="text-[11px] text-slate-400 font-medium">Surge Surprise Guarantee</span>
            </div>
            <div className="glass-panel p-3.5 rounded-2xl border border-slate-800 flex flex-col gap-1">
              <span className="font-display text-2xl font-bold text-emerald-400">100%</span>
              <span className="text-[11px] text-slate-400 font-medium">OTP Verified Safety</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Button
              size="lg"
              onClick={() => router.push("/rider")}
              rightIcon={<ArrowRight className="w-5 h-5" />}
              className="text-base font-bold shadow-xl shadow-brand-orange/30 hover:scale-105"
            >
              Book Your Ride Now
            </Button>
            <Button
              size="lg"
              variant="secondary"
              onClick={() => router.push("/driver/register")}
              className="text-base font-semibold border-slate-700 hover:border-slate-500"
            >
              Drive & Earn with Us
            </Button>
          </div>
        </motion.div>

        {/* Right Floating Glass Card Booking Widget */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="lg:col-span-5 relative"
        >
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/15 shadow-2xl relative z-10 flex flex-col gap-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-brand-orange" />
                Quick Fare Estimator
              </h3>
              <span className="text-[11px] font-semibold bg-brand-orange/20 text-brand-orange px-2.5 py-1 rounded-full">
                Bhubaneswar Live
              </span>
            </div>

            {/* Pickup Selector */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-brand-orange" /> Pickup Location
              </label>
              <select
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                className="w-full glass-input rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-brand-orange"
              >
                {BHUBANESWAR_POIS.map((poi) => (
                  <option key={poi.name} value={poi.name} className="bg-slate-900 text-white">
                    {poi.name} ({poi.category})
                  </option>
                ))}
              </select>
            </div>

            {/* Dropoff Selector */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Navigation className="w-4 h-4 text-brand-purple" /> Destination Location
              </label>
              <select
                value={drop}
                onChange={(e) => setDrop(e.target.value)}
                className="w-full glass-input rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-brand-purple"
              >
                {BHUBANESWAR_POIS.map((poi) => (
                  <option key={poi.name} value={poi.name} className="bg-slate-900 text-white">
                    {poi.name} ({poi.category})
                  </option>
                ))}
              </select>
            </div>

            {/* Estimated Fare Preview Cards */}
            <div className="grid grid-cols-3 gap-2 pt-2">
              <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 text-center hover:border-brand-orange transition-colors">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-medium">Bike</span>
                <span className="text-sm font-bold text-white">₹45 - ₹60</span>
                <span className="text-[10px] text-emerald-400 block font-semibold">ETA ~4 min</span>
              </div>
              <div className="bg-slate-900/80 p-2.5 rounded-xl border border-brand-orange/60 text-center bg-brand-orange/5 shadow-md">
                <span className="text-[10px] text-brand-orange uppercase tracking-wider block font-bold">Auto</span>
                <span className="text-sm font-extrabold text-white">₹85 - ₹110</span>
                <span className="text-[10px] text-emerald-400 block font-semibold">ETA ~3 min</span>
              </div>
              <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 text-center hover:border-brand-purple transition-colors">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-medium">Car</span>
                <span className="text-sm font-bold text-white">₹160 - ₹210</span>
                <span className="text-[10px] text-emerald-400 block font-semibold">ETA ~5 min</span>
              </div>
            </div>

            <Button
              onClick={() => router.push(`/rider?pickup=${encodeURIComponent(pickup)}&drop=${encodeURIComponent(drop)}`)}
              className="w-full font-bold py-3 text-sm mt-1"
            >
              Confirm Ride & View Live Route
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
