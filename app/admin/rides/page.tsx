"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { GlassCard } from "@/components/ui/GlassCard";
import { formatCurrency, formatDate } from "@/lib/utils";
import { MapPin, Navigation, Clock, Filter } from "lucide-react";

export default function AdminRidesPage() {
  const [filterStatus, setFilterStatus] = useState("all");

  const rides = [
    {
      id: "ride-9901",
      date: "2026-08-17T12:15:00Z",
      pickup: "Master Canteen Square",
      drop: "KIIT University & Square",
      rider: "Soumya Ranjan",
      driver: "Subhashish Sahoo",
      vehicle: "Auto",
      fare: 110.0,
      status: "completed",
    },
    {
      id: "ride-9902",
      date: "2026-08-17T12:40:00Z",
      pickup: "Bhubaneswar Railway Station",
      drop: "AIIMS Hospital",
      rider: "Deepak Pattnaik",
      driver: "Rakesh Mohanty",
      vehicle: "Car",
      fare: 195.0,
      status: "in_progress",
    },
    {
      id: "ride-9903",
      date: "2026-08-17T12:50:00Z",
      pickup: "Esplanade One Mall",
      drop: "Utkal University",
      rider: "Ananya Jena",
      driver: "Unassigned",
      vehicle: "Bike",
      fare: 50.0,
      status: "requested",
    },
  ];

  const filteredRides = rides.filter(
    (r) => filterStatus === "all" || r.status === filterStatus
  );

  return (
    <div className="min-h-screen flex flex-col bg-brand-dark">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="font-display text-3xl font-extrabold text-white">
              Realtime Rides Monitor
            </h1>
            <p className="text-xs text-slate-400">
              Live audit of all active, completed, and requested rides in Bhubaneswar.
            </p>
          </div>

          {/* Filter Dropdown */}
          <div className="flex items-center gap-2 bg-slate-900 px-3 py-2 rounded-xl border border-slate-800">
            <Filter className="w-4 h-4 text-brand-orange" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-transparent text-xs text-white focus:outline-none"
            >
              <option value="all" className="bg-slate-900">All Statuses</option>
              <option value="requested" className="bg-slate-900">Requested</option>
              <option value="in_progress" className="bg-slate-900">In Progress</option>
              <option value="completed" className="bg-slate-900">Completed</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {filteredRides.map((ride) => (
            <GlassCard key={ride.id} className="flex flex-col gap-3 p-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-semibold text-slate-300">
                  {formatDate(ride.date)} • #{ride.id}
                </span>
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full uppercase ${
                    ride.status === "completed"
                      ? "bg-emerald-500/20 text-emerald-400"
                      : ride.status === "in_progress"
                      ? "bg-brand-orange/20 text-brand-orange animate-pulse"
                      : "bg-amber-500/20 text-amber-300"
                  }`}
                >
                  {ride.status}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-brand-orange shrink-0" />
                  <span className="text-slate-200">From: {ride.pickup}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-brand-purple shrink-0" />
                  <span className="text-slate-200">To: {ride.drop}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
                <span className="text-slate-400">
                  Rider: <strong className="text-white">{ride.rider}</strong> | Driver: <strong className="text-white">{ride.driver}</strong>
                </span>
                <span className="font-extrabold text-white text-sm">
                  {formatCurrency(ride.fare)} ({ride.vehicle})
                </span>
              </div>
            </GlassCard>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
