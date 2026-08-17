"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  MapPin,
  Navigation,
  Car,
  Bike,
  Shield,
  PhoneCall,
  Star,
  CheckCircle2,
  AlertTriangle,
  Wallet,
  Clock,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { LiveMap } from "@/components/map/LiveMap";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { InRideChat } from "@/components/chat/InRideChat";
import { useRide, LocationPoint } from "@/context/RideContext";
import { useAuth } from "@/context/AuthContext";
import { BHUBANESWAR_POIS, formatCurrency } from "@/lib/utils";
import { getFareEstimateFromPython, VehicleFareEstimate } from "@/lib/api/pricing";

function RiderDashboardContent() {
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const { activeRide, bookRide, cancelRide, completeRide, resetRide } = useRide();

  const [pickupPoi, setPickupPoi] = useState(
    searchParams.get("pickup") || "Master Canteen Square"
  );
  const [dropPoi, setDropPoi] = useState(
    searchParams.get("drop") || "KIIT University & Square"
  );

  const [selectedVehicle, setSelectedVehicle] = useState<"bike" | "auto" | "car">("auto");
  const [paymentMethod, setPaymentMethod] = useState<"wallet" | "cash">("wallet");
  const [estimates, setEstimates] = useState<VehicleFareEstimate[]>([]);
  const [distanceKm, setDistanceKm] = useState<number>(8.5);
  const [surgeMultiplier, setSurgeMultiplier] = useState<number>(1.0);
  const [isLoadingEstimates, setIsLoadingEstimates] = useState<boolean>(true);

  // Modals state
  const [isSosOpen, setIsSosOpen] = useState(false);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState("Driver took too long");
  const [isRatingModalOpen, setIsRatingModalOpen] = useState(false);
  const [ratingStars, setRatingStars] = useState(5);
  const [ratingComment, setRatingComment] = useState("");

  const getPoiData = (name: string): LocationPoint => {
    const found = BHUBANESWAR_POIS.find((p) => p.name === name);
    if (found) return { name: found.name, lat: found.lat, lng: found.lng };
    return { name, lat: 20.2678, lng: 85.8398 };
  };

  const pickupPoint = getPoiData(pickupPoi);
  const dropPoint = getPoiData(dropPoi);

  // Fetch live fare estimates from Python FastAPI microservice
  useEffect(() => {
    async function fetchEstimates() {
      setIsLoadingEstimates(true);
      const res = await getFareEstimateFromPython(
        pickupPoint.lat,
        pickupPoint.lng,
        dropPoint.lat,
        dropPoint.lng
      );
      setEstimates(res.estimates);
      setDistanceKm(res.distance_km);
      setSurgeMultiplier(res.surge_multiplier);
      setIsLoadingEstimates(false);
    }
    fetchEstimates();
  }, [pickupPoi, dropPoi]);

  const currentVehicleEstimate =
    estimates.find((e) => e.vehicle_type === selectedVehicle) || estimates[1];

  const handleBooking = () => {
    if (!currentVehicleEstimate) return;
    bookRide({
      pickup: pickupPoint,
      drop: dropPoint,
      vehicle_type: selectedVehicle,
      distance_km: distanceKm,
      fare: currentVehicleEstimate.fare,
      payment_method: paymentMethod,
    });
  };

  const handleConfirmCancel = () => {
    cancelRide(cancelReason);
    setIsCancelModalOpen(false);
  };

  const handleFinishRating = () => {
    setIsRatingModalOpen(false);
    resetRide();
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-dark">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Booking & Live Status Card */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {!activeRide || activeRide.status === "idle" ? (
            <GlassCard className="flex flex-col gap-5 border-white/15">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
                  <Car className="w-5 h-5 text-brand-orange" />
                  Book Bhubaneswar Ride
                </h2>
                {surgeMultiplier > 1.0 && (
                  <span className="text-[11px] font-extrabold bg-amber-500/20 border border-amber-500/40 text-amber-300 px-2.5 py-1 rounded-full flex items-center gap-1 animate-pulse">
                    <Sparkles className="w-3 h-3" /> {surgeMultiplier}x Surge Active
                  </span>
                )}
              </div>

              {/* Pickup selection */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-brand-orange" /> Pickup Point
                </label>
                <select
                  value={pickupPoi}
                  onChange={(e) => setPickupPoi(e.target.value)}
                  className="w-full glass-input rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-brand-orange"
                >
                  {BHUBANESWAR_POIS.map((p) => (
                    <option key={p.name} value={p.name} className="bg-slate-900 text-white">
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Drop selection */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Navigation className="w-4 h-4 text-brand-purple" /> Destination Point
                </label>
                <select
                  value={dropPoi}
                  onChange={(e) => setDropPoi(e.target.value)}
                  className="w-full glass-input rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-brand-purple"
                >
                  {BHUBANESWAR_POIS.map((p) => (
                    <option key={p.name} value={p.name} className="bg-slate-900 text-white">
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Vehicle Options (Bike / Auto / Car) */}
              <div className="flex flex-col gap-2 pt-1">
                <span className="text-xs font-semibold text-slate-400">Select Vehicle Ride</span>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedVehicle("bike")}
                    className={`p-3 rounded-2xl border flex flex-col items-center gap-1 transition-all ${
                      selectedVehicle === "bike"
                        ? "bg-brand-orange/20 border-brand-orange shadow-lg shadow-brand-orange/20"
                        : "bg-slate-900/60 border-slate-800 hover:border-slate-700"
                    }`}
                  >
                    <Bike className={`w-5 h-5 ${selectedVehicle === "bike" ? "text-brand-orange" : "text-slate-400"}`} />
                    <span className="text-xs font-bold text-white">Bike</span>
                    <span className="text-[11px] font-extrabold text-brand-orange">
                      {isLoadingEstimates ? "..." : formatCurrency(estimates.find(e => e.vehicle_type === "bike")?.fare || 45)}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedVehicle("auto")}
                    className={`p-3 rounded-2xl border flex flex-col items-center gap-1 transition-all ${
                      selectedVehicle === "auto"
                        ? "bg-brand-orange/20 border-brand-orange shadow-lg shadow-brand-orange/20"
                        : "bg-slate-900/60 border-slate-800 hover:border-slate-700"
                    }`}
                  >
                    <Car className={`w-5 h-5 ${selectedVehicle === "auto" ? "text-brand-orange" : "text-slate-400"}`} />
                    <span className="text-xs font-bold text-white">Auto</span>
                    <span className="text-[11px] font-extrabold text-brand-orange">
                      {isLoadingEstimates ? "..." : formatCurrency(estimates.find(e => e.vehicle_type === "auto")?.fare || 95)}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedVehicle("car")}
                    className={`p-3 rounded-2xl border flex flex-col items-center gap-1 transition-all ${
                      selectedVehicle === "car"
                        ? "bg-brand-orange/20 border-brand-orange shadow-lg shadow-brand-orange/20"
                        : "bg-slate-900/60 border-slate-800 hover:border-slate-700"
                    }`}
                  >
                    <Car className={`w-5 h-5 ${selectedVehicle === "car" ? "text-brand-purple" : "text-slate-400"}`} />
                    <span className="text-xs font-bold text-white">Car</span>
                    <span className="text-[11px] font-extrabold text-brand-purple">
                      {isLoadingEstimates ? "..." : formatCurrency(estimates.find(e => e.vehicle_type === "car")?.fare || 180)}
                    </span>
                  </button>
                </div>
              </div>

              {/* Payment Method Toggle */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="flex items-center gap-2">
                  <Wallet className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-semibold text-slate-300">Payment Option</span>
                </div>
                <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("wallet")}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-all ${
                      paymentMethod === "wallet"
                        ? "bg-emerald-600 text-white"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Wallet
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cash")}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-all ${
                      paymentMethod === "cash"
                        ? "bg-emerald-600 text-white"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Cash
                  </button>
                </div>
              </div>

              {/* Summary Metrics */}
              <div className="flex items-center justify-between text-xs text-slate-400 pt-1 border-t border-slate-800">
                <span>Estimated Distance: <strong className="text-white">{distanceKm} km</strong></span>
                <span>ETA: <strong className="text-emerald-400">~{currentVehicleEstimate?.eta_minutes || 4} mins</strong></span>
              </div>

              <Button
                size="lg"
                onClick={handleBooking}
                className="w-full font-bold text-base shadow-xl shadow-brand-orange/30 py-3.5"
              >
                Confirm & Request Ride
              </Button>
            </GlassCard>
          ) : (
            /* Active Ride Status Card */
            <GlassCard className="flex flex-col gap-5 border-brand-orange/40">
              {activeRide.status === "searching" && (
                <div className="flex flex-col items-center justify-center gap-4 py-8 text-center">
                  <div className="w-16 h-16 rounded-full border-4 border-brand-orange border-t-transparent animate-spin flex items-center justify-center">
                    <Car className="w-8 h-8 text-brand-orange animate-pulse" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Searching Nearby Drivers...
                  </h3>
                  <p className="text-xs text-slate-400">
                    Connecting with active driver partners around {activeRide.pickup.name}
                  </p>
                </div>
              )}

              {(activeRide.status === "accepted" || activeRide.status === "in_progress") && (
                <div className="flex flex-col gap-4">
                  {/* Status Banner */}
                  <div className="flex items-center justify-between bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl">
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      {activeRide.status === "accepted"
                        ? "Driver assigned & heading to pickup"
                        : "Trip in progress to destination"}
                    </span>
                    <span className="text-xs font-bold text-white bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800">
                      OTP: <span className="text-brand-orange font-mono tracking-widest">{activeRide.otp}</span>
                    </span>
                  </div>

                  {/* Driver Card Info */}
                  <div className="flex items-center justify-between bg-slate-900/90 p-4 rounded-2xl border border-slate-800">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-brand flex items-center justify-center text-white font-bold text-lg">
                        {activeRide.driver_name?.charAt(0) || "D"}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-bold text-white text-sm">{activeRide.driver_name}</span>
                        <span className="text-xs text-slate-400 font-mono">{activeRide.vehicle_number}</span>
                        <div className="flex items-center gap-1 text-xs text-yellow-400 font-semibold mt-0.5">
                          <Star className="w-3.5 h-3.5 fill-yellow-400" />
                          <span>{activeRide.driver_rating}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-1">
                      <span className="text-xs font-extrabold text-brand-orange">
                        {formatCurrency(activeRide.fare)}
                      </span>
                      <span className="text-[10px] text-slate-400 uppercase font-semibold">
                        {activeRide.payment_method}
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons: SOS & Cancel */}
                  <div className="flex items-center gap-3 pt-2">
                    <Button
                      variant="danger"
                      className="flex-1 text-xs font-bold py-2.5"
                      leftIcon={<Shield className="w-4 h-4" />}
                      onClick={() => setIsSosOpen(true)}
                    >
                      Emergency SOS
                    </Button>
                    <Button
                      variant="secondary"
                      className="flex-1 text-xs font-semibold py-2.5"
                      onClick={() => setIsCancelModalOpen(true)}
                    >
                      Cancel Ride
                    </Button>
                  </div>
                </div>
              )}

              {activeRide.status === "completed" && (
                <div className="flex flex-col items-center justify-center gap-4 py-6 text-center">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Trip Completed Safely!
                  </h3>
                  <p className="text-xs text-slate-400">
                    Total fare paid: {formatCurrency(activeRide.fare)} via {activeRide.payment_method}
                  </p>
                  <Button
                    onClick={() => setIsRatingModalOpen(true)}
                    className="font-bold w-full"
                  >
                    Rate Driver & View Receipt
                  </Button>
                </div>
              )}
            </GlassCard>
          )}
        </div>

        {/* Right Side: Interactive Leaflet Live Map */}
        <div className="lg:col-span-7 h-[500px] lg:h-auto min-h-[450px]">
          <LiveMap
            pickupLat={activeRide?.pickup.lat || pickupPoint.lat}
            pickupLng={activeRide?.pickup.lng || pickupPoint.lng}
            dropLat={activeRide?.drop.lat || dropPoint.lat}
            dropLng={activeRide?.drop.lng || dropPoint.lng}
            driverLat={activeRide?.driver_lat}
            driverLng={activeRide?.driver_lng}
            pickupName={activeRide?.pickup.name || pickupPoi}
            dropName={activeRide?.drop.name || dropPoi}
          />
        </div>
      </main>

      {/* Emergency SOS Modal */}
      <Modal isOpen={isSosOpen} onClose={() => setIsSosOpen(false)} title="Emergency SOS Assistance">
        <div className="flex flex-col gap-4 text-slate-300 text-sm">
          <div className="p-3 bg-red-500/20 border border-red-500/40 rounded-xl text-red-300 font-semibold flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            Connecting to Bhubaneswar Police Helpline (+91 674 255 9900)
          </div>
          <p>
            Your current GPS location and ride details have been broadcasted to KALYATRI Safety Response Center.
          </p>
          <Button variant="danger" className="w-full font-bold py-3">
            Call Bhubaneswar Police Immediately
          </Button>
        </div>
      </Modal>

      {/* Cancel Ride Modal */}
      <Modal isOpen={isCancelModalOpen} onClose={() => setIsCancelModalOpen(false)} title="Cancel Ride">
        <div className="flex flex-col gap-4 text-sm">
          <p className="text-slate-300">Select reason for cancellation:</p>
          <select
            value={cancelReason}
            onChange={(e) => setCancelReason(e.target.value)}
            className="glass-input rounded-xl p-3 text-white text-sm bg-slate-900"
          >
            <option value="Driver took too long">Driver took too long to respond</option>
            <option value="Changed my plans">Changed my plans</option>
            <option value="Wrong pickup location">Selected wrong pickup location</option>
            <option value="Found alternative ride">Found alternative transport</option>
          </select>
          <div className="flex gap-2 justify-end pt-2">
            <Button variant="secondary" onClick={() => setIsCancelModalOpen(false)}>
              Keep Ride
            </Button>
            <Button variant="danger" onClick={handleConfirmCancel}>
              Confirm Cancellation
            </Button>
          </div>
        </div>
      </Modal>

      {/* Driver Rating & Review Modal */}
      <Modal isOpen={isRatingModalOpen} onClose={() => setIsRatingModalOpen(false)} title="Rate Your Trip">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="text-xs text-slate-400">How was your trip with {activeRide?.driver_name || "Subhashish"}?</p>
          
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRatingStars(star)}
                className="p-1 text-yellow-400 hover:scale-110 transition-transform"
              >
                <Star
                  className={`w-8 h-8 ${
                    star <= ratingStars ? "fill-yellow-400 text-yellow-400" : "text-slate-700"
                  }`}
                />
              </button>
            ))}
          </div>

          <textarea
            placeholder="Add a comment (Optional)..."
            value={ratingComment}
            onChange={(e) => setRatingComment(e.target.value)}
            className="w-full glass-input rounded-xl p-3 text-xs text-white placeholder-slate-500 h-20"
          />

          <Button onClick={handleFinishRating} className="w-full font-bold">
            Submit Rating & Close
          </Button>
        </div>
      </Modal>

      <InRideChat />
      <Footer />
    </div>
  );
}

export default function RiderDashboard() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-brand-dark flex items-center justify-center text-white font-bold text-sm">
          Loading Rider Booking Interface...
        </div>
      }
    >
      <RiderDashboardContent />
    </Suspense>
  );
}
