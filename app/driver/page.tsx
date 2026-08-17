"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { LiveMap } from "@/components/map/LiveMap";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { InRideChat } from "@/components/chat/InRideChat";
import { useAuth } from "@/context/AuthContext";
import { useRide } from "@/context/RideContext";
import { formatCurrency } from "@/lib/utils";
import {
  Power,
  MapPin,
  Navigation,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Award,
  TrendingUp,
  KeyRound,
  DollarSign,
} from "lucide-react";

export default function DriverDashboard() {
  const { user, driverProfile, toggleDriverOnline } = useAuth();
  const {
    activeRide,
    incomingRequest,
    requestCountdown,
    acceptRideRequest,
    declineRideRequest,
    verifyOTPAndStartRide,
    completeRide,
  } = useRide();

  const [inputOtp, setInputOtp] = useState("");
  const [otpError, setOtpError] = useState("");

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setOtpError("");
    const success = verifyOTPAndStartRide(inputOtp);
    if (!success) {
      setOtpError("Invalid OTP! Check rider OTP (Test: 1234)");
    } else {
      setInputOtp("");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-dark">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Driver Controls & Operational Panel */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Online / Offline Toggle Banner */}
          <GlassCard className="flex items-center justify-between p-5 border-white/15">
            <div className="flex items-center gap-3">
              <div
                className={`w-3 h-3 rounded-full ${
                  driverProfile?.is_online ? "bg-emerald-400 animate-pulse" : "bg-slate-600"
                }`}
              />
              <div className="flex flex-col">
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Driver Duty Status
                </span>
                <span className="text-sm font-semibold text-slate-300">
                  {driverProfile?.is_online ? "ONLINE (Receiving Bhubaneswar Requests)" : "OFFLINE"}
                </span>
              </div>
            </div>

            <Button
              variant={driverProfile?.is_online ? "danger" : "success"}
              size="sm"
              onClick={toggleDriverOnline}
              className="font-bold rounded-xl"
              leftIcon={<Power className="w-4 h-4" />}
            >
              {driverProfile?.is_online ? "Go Offline" : "Go Online"}
            </Button>
          </GlassCard>

          {/* Active Ride Operational State */}
          {activeRide && activeRide.status !== "idle" && activeRide.status !== "searching" ? (
            <GlassCard className="flex flex-col gap-5 border-brand-orange/40">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold text-brand-orange uppercase">
                  Current Trip: {activeRide.status.toUpperCase()}
                </span>
                <span className="text-sm font-black text-white">{formatCurrency(activeRide.fare)}</span>
              </div>

              {/* Pickup & Drop detail */}
              <div className="flex flex-col gap-3 text-xs bg-slate-900/90 p-4 rounded-xl border border-slate-800">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-brand-orange shrink-0" />
                  <div>
                    <span className="text-slate-400 block text-[10px]">Pickup Location:</span>
                    <span className="text-white font-bold">{activeRide.pickup.name}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-2 border-t border-slate-800/60">
                  <Navigation className="w-4 h-4 text-brand-purple shrink-0" />
                  <div>
                    <span className="text-slate-400 block text-[10px]">Drop Location:</span>
                    <span className="text-white font-bold">{activeRide.drop.name}</span>
                  </div>
                </div>
              </div>

              {/* Rider Info Card */}
              <div className="flex items-center justify-between bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-white">{activeRide.rider_name}</span>
                  <span className="text-[10px] text-slate-400">{activeRide.rider_phone}</span>
                </div>
                <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/30">
                  Payment: {activeRide.payment_method.toUpperCase()}
                </span>
              </div>

              {/* Step 1: Verify Rider OTP to Start Trip */}
              {activeRide.status === "accepted" && (
                <form onSubmit={handleVerifyOtp} className="flex flex-col gap-3 pt-2">
                  <div className="p-3 bg-brand-orange/10 border border-brand-orange/30 rounded-xl text-xs text-slate-300">
                    Ask rider for their <strong>4-digit OTP code</strong> to start navigation.
                  </div>

                  <Input
                    label="Enter Rider 4-Digit OTP"
                    placeholder="1234"
                    maxLength={4}
                    value={inputOtp}
                    onChange={(e) => setInputOtp(e.target.value)}
                    error={otpError}
                    leftIcon={<KeyRound className="w-4 h-4" />}
                  />

                  <Button type="submit" size="lg" className="w-full font-bold">
                    Verify OTP & Start Trip
                  </Button>
                </form>
              )}

              {/* Step 2: Trip in progress -> Complete Trip */}
              {activeRide.status === "in_progress" && (
                <div className="flex flex-col gap-3 pt-2">
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-xs text-emerald-400 font-semibold flex items-center gap-2">
                    <Navigation className="w-4 h-4 animate-spin" />
                    Trip In Progress to Destination. Drive Safely!
                  </div>

                  <Button onClick={completeRide} size="lg" variant="success" className="w-full font-bold">
                    Arrived at Dropoff & Complete Trip
                  </Button>
                </div>
              )}
            </GlassCard>
          ) : (
            /* Idle Earnings Summary Cards */
            <div className="grid grid-cols-2 gap-4">
              <GlassCard className="flex flex-col gap-2 p-5">
                <div className="flex items-center justify-between text-slate-400 text-xs">
                  <span>Today's Earnings</span>
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                </div>
                <span className="font-display text-2xl font-black text-white">₹1,450.00</span>
                <span className="text-[10px] text-emerald-400 font-semibold">12 Rides Completed</span>
              </GlassCard>

              <GlassCard className="flex flex-col gap-2 p-5">
                <div className="flex items-center justify-between text-slate-400 text-xs">
                  <span>Rating Score</span>
                  <Award className="w-4 h-4 text-yellow-400" />
                </div>
                <span className="font-display text-2xl font-black text-white">4.85 ★</span>
                <span className="text-[10px] text-slate-400">Min Threshold: 3.50</span>
              </GlassCard>
            </div>
          )}
        </div>

        {/* Right Side: Navigation Map */}
        <div className="lg:col-span-7 h-[500px] lg:h-auto min-h-[450px]">
          <LiveMap
            pickupLat={activeRide?.pickup.lat || 20.2678}
            pickupLng={activeRide?.pickup.lng || 85.8398}
            dropLat={activeRide?.drop.lat || 20.3533}
            dropLng={activeRide?.drop.lng || 85.8189}
            driverLat={driverProfile?.current_lat || 20.2700}
            driverLng={driverProfile?.current_lng || 85.8350}
            pickupName={activeRide?.pickup.name || "Master Canteen"}
            dropName={activeRide?.drop.name || "KIIT Square"}
          />
        </div>
      </main>

      {/* Incoming Ride Request Modal Overlay */}
      <Modal
        isOpen={!!incomingRequest}
        onClose={declineRideRequest}
        title="⚡ INCOMING RIDE REQUEST"
      >
        {incomingRequest && (
          <div className="flex flex-col gap-5 text-slate-200">
            {/* Countdown timer bar */}
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-brand-orange h-full transition-all duration-1000 ease-linear"
                style={{ width: `${(requestCountdown / 15) * 100}%` }}
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-brand-orange">
                Time Remaining: {requestCountdown}s
              </span>
              <span className="text-lg font-black text-white">
                {formatCurrency(incomingRequest.fare)}
              </span>
            </div>

            <div className="flex flex-col gap-3 bg-slate-900 p-4 rounded-xl border border-slate-800 text-xs">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-orange" />
                <span>Pickup: <strong>{incomingRequest.pickup.name}</strong></span>
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                <Navigation className="w-4 h-4 text-brand-purple" />
                <span>Drop: <strong>{incomingRequest.drop.name}</strong></span>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button variant="secondary" onClick={declineRideRequest} className="flex-1 font-bold">
                Decline
              </Button>
              <Button variant="primary" onClick={acceptRideRequest} className="flex-1 font-bold text-base py-3">
                ACCEPT RIDE
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <InRideChat />
      <Footer />
    </div>
  );
}
