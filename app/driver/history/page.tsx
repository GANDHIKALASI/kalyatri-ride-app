"use client";

import React from "react";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { GlassCard } from "@/components/ui/GlassCard";
import { formatCurrency, formatDate } from "@/lib/utils";
import { MapPin, Navigation, Clock, CheckCircle2 } from "lucide-react";

export default function DriverHistoryPage() {
  const driverRides = [
    {
      id: "ride-9901",
      date: "2026-08-17T11:20:00Z",
      pickup: "Master Canteen Square",
      drop: "KIIT University & Square",
      rider: "Soumya Ranjan",
      fare: 110.0,
      payment: "wallet",
      status: "completed",
    },
    {
      id: "ride-9844",
      date: "2026-08-16T16:10:00Z",
      pickup: "Utkal University (Vani Vihar)",
      drop: "Esplanade One Mall",
      rider: "Priya Das",
      fare: 85.0,
      payment: "cash",
      status: "completed",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-brand-dark">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-3xl font-extrabold text-white">
            Driver Completed Trips Log
          </h1>
          <p className="text-xs text-slate-400">
            List of all completed rides and fare captures.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {driverRides.map((ride) => (
            <GlassCard key={ride.id} className="flex flex-col gap-3 p-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-semibold text-slate-300">
                  {formatDate(ride.date)}
                </span>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30">
                  {formatCurrency(ride.fare)} ({ride.payment.toUpperCase()})
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-brand-orange shrink-0" />
                  <span className="text-slate-200">Pickup: {ride.pickup}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-brand-purple shrink-0" />
                  <span className="text-slate-200">Drop: {ride.drop}</span>
                </div>
              </div>

              <div className="text-xs text-slate-400 pt-2 border-t border-slate-800">
                Rider: <strong className="text-white">{ride.rider}</strong>
              </div>
            </GlassCard>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
