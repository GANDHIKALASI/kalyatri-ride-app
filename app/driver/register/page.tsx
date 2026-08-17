"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Car, User, Mail, Phone, FileText, Upload, ShieldCheck, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { GlassCard } from "@/components/ui/GlassCard";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";

export default function DriverRegisterPage() {
  const router = useRouter();
  const { registerDriver } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [vehicleType, setVehicleType] = useState<"bike" | "auto" | "car">("auto");
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [licenseFile, setLicenseFile] = useState<string | null>(null);
  const [rcFile, setRcFile] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !vehicleNumber) return;
    setIsLoading(true);

    await registerDriver({
      name,
      email,
      phone,
      vehicle_type: vehicleType,
      vehicle_number: vehicleNumber,
      license_url: licenseFile || undefined,
      rc_url: rcFile || undefined,
    });

    setIsLoading(false);
    setIsSuccess(true);
    setTimeout(() => {
      router.push("/driver");
    }, 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-dark">
      <Navbar />

      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8 relative">
        <div className="w-full max-w-xl">
          <GlassCard className="flex flex-col gap-6 p-8 border-white/15">
            <div className="text-center flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-2xl bg-gradient-brand flex items-center justify-center text-white shadow-lg shadow-brand-orange/30">
                <Car className="w-6 h-6" />
              </div>
              <h2 className="font-display text-2xl font-black text-white">
                Become a KALYATRI Driver Partner
              </h2>
              <p className="text-xs text-slate-400">
                Earn daily payouts with Bhubaneswar's highest driver revenue share!
              </p>
            </div>

            {isSuccess ? (
              <div className="flex flex-col items-center justify-center gap-4 py-8 text-center">
                <CheckCircle2 className="w-16 h-16 text-emerald-400 animate-bounce" />
                <h3 className="font-display text-xl font-bold text-white">
                  Registration & Documents Submitted!
                </h3>
                <p className="text-xs text-slate-300">
                  Your partner profile is verified. Redirecting to driver dashboard...
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    placeholder="Subhashish Sahoo"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    leftIcon={<User className="w-4 h-4" />}
                    required
                  />

                  <Input
                    label="Bhubaneswar Phone"
                    placeholder="+91 91234 56789"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    leftIcon={<Phone className="w-4 h-4" />}
                    required
                  />
                </div>

                <Input
                  label="Email Address"
                  type="email"
                  placeholder="driver@kalyatri.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  leftIcon={<Mail className="w-4 h-4" />}
                  required
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-300">Vehicle Type</label>
                    <select
                      value={vehicleType}
                      onChange={(e: any) => setVehicleType(e.target.value)}
                      className="glass-input rounded-xl px-3.5 py-2.5 text-sm text-white bg-slate-900"
                    >
                      <option value="bike">Bike (2-Wheeler)</option>
                      <option value="auto">Auto (3-Wheeler)</option>
                      <option value="car">Car (4-Wheeler)</option>
                    </select>
                  </div>

                  <Input
                    label="Vehicle Plate Number"
                    placeholder="OD-02-AK-4589"
                    value={vehicleNumber}
                    onChange={(e) => setVehicleNumber(e.target.value)}
                    leftIcon={<FileText className="w-4 h-4" />}
                    required
                  />
                </div>

                {/* Document Upload Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-300">Driving License Upload</label>
                    <div className="glass-panel p-4 rounded-xl border border-dashed border-slate-700 text-center flex flex-col items-center gap-2 cursor-pointer hover:border-brand-orange">
                      <Upload className="w-5 h-5 text-brand-orange" />
                      <span className="text-[11px] text-slate-400">Upload Driving License (PDF/JPG)</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-300">Vehicle RC Upload</label>
                    <div className="glass-panel p-4 rounded-xl border border-dashed border-slate-700 text-center flex flex-col items-center gap-2 cursor-pointer hover:border-brand-pink">
                      <Upload className="w-5 h-5 text-brand-pink" />
                      <span className="text-[11px] text-slate-400">Upload Registration Certificate</span>
                    </div>
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  isLoading={isLoading}
                  className="w-full mt-3 font-bold"
                >
                  Submit Registration for Admin Approval
                </Button>
              </form>
            )}
          </GlassCard>
        </div>
      </main>

      <Footer />
    </div>
  );
}
