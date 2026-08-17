"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { CheckCircle2, XCircle, AlertTriangle, ShieldCheck, FileText, ExternalLink } from "lucide-react";

interface AdminDriverItem {
  id: string;
  name: string;
  phone: string;
  vehicle_type: string;
  vehicle_number: string;
  rating: number;
  status: "pending" | "verified" | "rejected" | "suspended";
  license_url: string;
  rc_url: string;
}

const MOCK_DRIVERS: AdminDriverItem[] = [
  {
    id: "driver-202",
    name: "Subhashish Sahoo",
    phone: "+919123456789",
    vehicle_type: "auto",
    vehicle_number: "OD-02-AK-4589",
    rating: 4.85,
    status: "verified",
    license_url: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400",
    rc_url: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400",
  },
  {
    id: "driver-505",
    name: "Rakesh Mohanty",
    phone: "+919811223344",
    vehicle_type: "car",
    vehicle_number: "OD-02-BF-9921",
    rating: 4.70,
    status: "pending",
    license_url: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400",
    rc_url: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400",
  },
  {
    id: "driver-909",
    name: "Badal Mishra",
    phone: "+919777889900",
    vehicle_type: "bike",
    vehicle_number: "OD-02-ZX-1122",
    rating: 3.20, // Below 3.5 threshold!
    status: "suspended",
    license_url: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400",
    rc_url: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400",
  },
];

export default function AdminDriversPage() {
  const [drivers, setDrivers] = useState<AdminDriverItem[]>(MOCK_DRIVERS);
  const [previewDriver, setPreviewDriver] = useState<AdminDriverItem | null>(null);

  const handleApprove = (id: string) => {
    setDrivers((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: "verified" } : d))
    );
    setPreviewDriver(null);
  };

  const handleReject = (id: string) => {
    setDrivers((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: "rejected" } : d))
    );
    setPreviewDriver(null);
  };

  const handleSuspend = (id: string) => {
    setDrivers((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: "suspended" } : d))
    );
    setPreviewDriver(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-dark">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-3xl font-extrabold text-white">
            Driver Verification & Management
          </h1>
          <p className="text-xs text-slate-400">
            Review uploaded licenses/RC documents, approve applications, or suspend partners falling below the 3.5 rating floor.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {drivers.map((driver) => (
            <GlassCard key={driver.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-white uppercase">
                  {driver.vehicle_type}
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-base">{driver.name}</span>
                    <span className="text-xs text-slate-400 font-mono">({driver.vehicle_number})</span>
                  </div>
                  <span className="text-xs text-slate-400">Phone: {driver.phone}</span>
                  <span className="text-xs font-semibold text-yellow-400">Rating: {driver.rating} ★</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full uppercase ${
                    driver.status === "verified"
                      ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                      : driver.status === "pending"
                      ? "bg-amber-500/20 text-amber-300 border border-amber-500/30 animate-pulse"
                      : "bg-red-500/20 text-red-400 border border-red-500/30"
                  }`}
                >
                  {driver.status}
                </span>

                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setPreviewDriver(driver)}
                  className="font-bold text-xs"
                >
                  Review Documents
                </Button>
              </div>
            </GlassCard>
          ))}
        </div>
      </main>

      {/* Review Documents Modal */}
      <Modal isOpen={!!previewDriver} onClose={() => setPreviewDriver(null)} title="Review Driver Documents">
        {previewDriver && (
          <div className="flex flex-col gap-4 text-xs text-slate-300">
            <div className="flex justify-between bg-slate-900 p-3 rounded-xl border border-slate-800 text-white font-bold">
              <span>{previewDriver.name} ({previewDriver.vehicle_number})</span>
              <span>Rating: {previewDriver.rating} ★</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <span className="font-semibold text-slate-400">Driving License Preview:</span>
                <div className="w-full h-32 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center p-2 text-slate-400 text-center">
                  <FileText className="w-6 h-6 text-brand-orange" />
                  <span className="text-[10px] ml-2">License PDF/JPG Verified</span>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-semibold text-slate-400">Vehicle RC Preview:</span>
                <div className="w-full h-32 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center p-2 text-slate-400 text-center">
                  <FileText className="w-6 h-6 text-brand-pink" />
                  <span className="text-[10px] ml-2">RC PDF/JPG Verified</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-3 border-t border-slate-800">
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleReject(previewDriver.id)}
                className="flex-1 font-bold"
              >
                Reject Application
              </Button>
              <Button
                variant="success"
                size="sm"
                onClick={() => handleApprove(previewDriver.id)}
                className="flex-1 font-bold"
              >
                Approve Driver
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <Footer />
    </div>
  );
}
