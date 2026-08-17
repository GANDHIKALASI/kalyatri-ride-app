"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { GlassCard } from "@/components/ui/GlassCard";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Clock, MapPin, Navigation, Star, Download } from "lucide-react";
import { Modal } from "@/components/ui/Modal";

interface PastRide {
  id: string;
  date: string;
  pickup: string;
  drop: string;
  driver_name: string;
  vehicle_type: string;
  fare: number;
  payment_method: string;
  rating: number;
}

const MOCK_PAST_RIDES: PastRide[] = [
  {
    id: "ride-9901",
    date: "2026-08-16T14:30:00Z",
    pickup: "Master Canteen Square",
    drop: "KIIT University & Square",
    driver_name: "Subhashish Sahoo",
    vehicle_type: "Auto",
    fare: 110.0,
    payment_method: "wallet",
    rating: 5,
  },
  {
    id: "ride-9844",
    date: "2026-08-15T09:15:00Z",
    pickup: "Bhubaneswar Railway Station",
    drop: "Biju Patnaik Airport (BBI)",
    driver_name: "Rakesh Mohanty",
    vehicle_type: "Car",
    fare: 210.0,
    payment_method: "cash",
    rating: 4,
  },
  {
    id: "ride-9712",
    date: "2026-08-12T18:45:00Z",
    pickup: "Esplanade One Mall",
    drop: "Utkal University (Vani Vihar)",
    driver_name: "Manas Das",
    vehicle_type: "Bike",
    fare: 55.0,
    payment_method: "wallet",
    rating: 5,
  },
];

export default function RideHistoryPage() {
  const [selectedRide, setSelectedRide] = useState<PastRide | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-brand-dark">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-3xl font-extrabold text-white">
            Ride History & Receipts
          </h1>
          <p className="text-xs text-slate-400">
            View your completed trips across Bhubaneswar with digital tax receipts.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {MOCK_PAST_RIDES.map((ride) => (
            <GlassCard key={ride.id} hoverEffect className="flex flex-col gap-4 p-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-brand-orange" />
                  <span className="text-xs font-semibold text-slate-300">
                    {formatDate(ride.date)}
                  </span>
                </div>
                <span className="text-xs font-bold text-brand-orange bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/30">
                  {ride.vehicle_type} • {formatCurrency(ride.fare)}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-brand-orange shrink-0" />
                  <span className="text-slate-200">{ride.pickup}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-brand-purple shrink-0" />
                  <span className="text-slate-200">{ride.drop}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
                <span className="text-slate-400">
                  Driver: <strong className="text-white">{ride.driver_name}</strong>
                </span>
                <button
                  onClick={() => setSelectedRide(ride)}
                  className="text-brand-orange font-bold hover:underline flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" /> View Receipt
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      </main>

      {/* Receipt Modal */}
      <Modal isOpen={!!selectedRide} onClose={() => setSelectedRide(null)} title="KALYATRI Tax Invoice Receipt">
        {selectedRide && (
          <div className="flex flex-col gap-4 text-xs text-slate-300">
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col gap-2">
              <div className="flex justify-between font-bold text-white text-sm">
                <span>Receipt #{selectedRide.id}</span>
                <span>{formatCurrency(selectedRide.fare)}</span>
              </div>
              <p className="text-[10px] text-slate-500">{formatDate(selectedRide.date)}</p>
              <div className="border-t border-slate-800 my-1 pt-2 flex flex-col gap-1">
                <p><strong>From:</strong> {selectedRide.pickup}</p>
                <p><strong>To:</strong> {selectedRide.drop}</p>
                <p><strong>Driver:</strong> {selectedRide.driver_name}</p>
                <p><strong>Payment Method:</strong> {selectedRide.payment_method.toUpperCase()}</p>
              </div>
            </div>
            <button
              onClick={() => setSelectedRide(null)}
              className="w-full bg-slate-800 text-white font-bold py-2.5 rounded-xl hover:bg-slate-700"
            >
              Download PDF Receipt
            </button>
          </div>
        )}
      </Modal>

      <Footer />
    </div>
  );
}
