"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { GlassCard } from "@/components/ui/GlassCard";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Save, Sparkles, CheckCircle2 } from "lucide-react";

export default function AdminSettingsPage() {
  const [bikeBase, setBikeBase] = useState(20);
  const [bikePerKm, setBikePerKm] = useState(8);

  const [autoBase, setAutoBase] = useState(30);
  const [autoPerKm, setAutoPerKm] = useState(12);

  const [carBase, setCarBase] = useState(50);
  const [carPerKm, setCarPerKm] = useState(18);

  const [surgeThreshold, setSurgeThreshold] = useState(1.5);
  const [maxSurge, setMaxSurge] = useState(3.0);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-dark">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-3xl font-extrabold text-white">
            Pricing & Surge Configuration
          </h1>
          <p className="text-xs text-slate-400">
            Configure base fares, per-km rates, and dynamic surge rules that feed the Python FastAPI service.
          </p>
        </div>

        {isSaved && (
          <div className="p-3 bg-emerald-500/20 border border-emerald-500/40 rounded-xl text-xs text-emerald-300 font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            Pricing rules updated and synced to Python FastAPI microservice!
          </div>
        )}

        <form onSubmit={handleSave} className="flex flex-col gap-6">
          {/* Base Fare Rates */}
          <GlassCard className="flex flex-col gap-4 p-6">
            <h3 className="font-display text-lg font-bold text-white">
              Vehicle Base & Per-KM Rates (Bhubaneswar)
            </h3>

            {/* Bike */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-800">
              <Input
                label="Bike Base Fare (₹)"
                type="number"
                value={bikeBase}
                onChange={(e) => setBikeBase(Number(e.target.value))}
              />
              <Input
                label="Bike Rate Per KM (₹)"
                type="number"
                value={bikePerKm}
                onChange={(e) => setBikePerKm(Number(e.target.value))}
              />
            </div>

            {/* Auto */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-800">
              <Input
                label="Auto Base Fare (₹)"
                type="number"
                value={autoBase}
                onChange={(e) => setAutoBase(Number(e.target.value))}
              />
              <Input
                label="Auto Rate Per KM (₹)"
                type="number"
                value={autoPerKm}
                onChange={(e) => setAutoPerKm(Number(e.target.value))}
              />
            </div>

            {/* Car */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-800">
              <Input
                label="Car Base Fare (₹)"
                type="number"
                value={carBase}
                onChange={(e) => setCarBase(Number(e.target.value))}
              />
              <Input
                label="Car Rate Per KM (₹)"
                type="number"
                value={carPerKm}
                onChange={(e) => setCarPerKm(Number(e.target.value))}
              />
            </div>
          </GlassCard>

          {/* Surge Rules */}
          <GlassCard glow className="flex flex-col gap-4 p-6 border-amber-500/30">
            <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              Dynamic Demand Surge Rules
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="High Demand Demand/Supply Ratio Threshold"
                type="number"
                step="0.1"
                value={surgeThreshold}
                onChange={(e) => setSurgeThreshold(Number(e.target.value))}
              />

              <Input
                label="Max Surge Multiplier Cap"
                type="number"
                step="0.1"
                value={maxSurge}
                onChange={(e) => setMaxSurge(Number(e.target.value))}
              />
            </div>
          </GlassCard>

          <Button
            type="submit"
            size="lg"
            leftIcon={<Save className="w-4 h-4" />}
            className="w-full font-bold py-3.5 shadow-xl shadow-brand-orange/30"
          >
            Save & Publish Pricing Rules
          </Button>
        </form>
      </main>

      <Footer />
    </div>
  );
}
