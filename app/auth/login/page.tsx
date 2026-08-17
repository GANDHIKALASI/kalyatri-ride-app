"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Car, Mail, Lock, Phone, ArrowRight, Shield } from "lucide-react";
import { useAuth, UserRole } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { GlassCard } from "@/components/ui/GlassCard";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";

export default function LoginPage() {
  const router = useRouter();
  const { loginWithEmail } = useAuth();
  const [role, setRole] = useState<UserRole>("rider");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [authMode, setAuthMode] = useState<"email" | "phone">("email");
  const [otpSent, setOtpSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    await loginWithEmail(email || `${role}@kalyatri.in`, role);

    setIsLoading(false);
    if (role === "rider") router.push("/rider");
    else if (role === "driver") router.push("/driver");
    else if (role === "admin") router.push("/admin");
  };

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;
    setOtpSent(true);
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await loginWithEmail(`${phone}@kalyatri.in`, role);
    setIsLoading(false);
    if (role === "rider") router.push("/rider");
    else if (role === "driver") router.push("/driver");
    else if (role === "admin") router.push("/admin");
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-dark">
      <Navbar />

      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8 relative">
        <div className="w-full max-w-md">
          <GlassCard className="flex flex-col gap-6 p-8 border-white/15">
            <div className="text-center flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-2xl bg-gradient-brand flex items-center justify-center text-white shadow-lg shadow-brand-orange/30">
                <Car className="w-6 h-6" />
              </div>
              <h2 className="font-display text-2xl font-black text-white">
                Welcome Back to KALYATRI
              </h2>
              <p className="text-xs text-slate-400">
                Select your role to sign into your Bhubaneswar account
              </p>
            </div>

            {/* Role Selection Switcher */}
            <div className="grid grid-cols-3 gap-1 bg-slate-900/90 p-1.5 rounded-xl border border-slate-800">
              <button
                type="button"
                onClick={() => setRole("rider")}
                className={`py-2 text-xs font-bold rounded-lg transition-all ${
                  role === "rider"
                    ? "bg-gradient-brand text-white shadow-md"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Rider
              </button>
              <button
                type="button"
                onClick={() => setRole("driver")}
                className={`py-2 text-xs font-bold rounded-lg transition-all ${
                  role === "driver"
                    ? "bg-gradient-brand text-white shadow-md"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Driver
              </button>
              <button
                type="button"
                onClick={() => setRole("admin")}
                className={`py-2 text-xs font-bold rounded-lg transition-all ${
                  role === "admin"
                    ? "bg-gradient-brand text-white shadow-md"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Admin
              </button>
            </div>

            {/* Auth Mode Toggle */}
            <div className="flex justify-center gap-4 text-xs font-semibold text-slate-400">
              <button
                onClick={() => setAuthMode("email")}
                className={authMode === "email" ? "text-brand-orange underline" : "hover:text-white"}
              >
                Email + Password
              </button>
              <span>|</span>
              <button
                onClick={() => setAuthMode("phone")}
                className={authMode === "phone" ? "text-brand-orange underline" : "hover:text-white"}
              >
                Phone OTP
              </button>
            </div>

            {authMode === "email" ? (
              <form onSubmit={handleLogin} className="flex flex-col gap-4">
                <Input
                  label="Email Address"
                  type="email"
                  placeholder={`${role}@kalyatri.in`}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  leftIcon={<Mail className="w-4 h-4" />}
                />

                <Input
                  label="Password"
                  type="password"
                  placeholder="••••••••"
                  defaultValue="kalyatri2026"
                  leftIcon={<Lock className="w-4 h-4" />}
                />

                <Button
                  type="submit"
                  size="lg"
                  isLoading={isLoading}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  className="w-full mt-2 font-bold"
                >
                  Log In as {role.toUpperCase()}
                </Button>
              </form>
            ) : (
              <div>
                {!otpSent ? (
                  <form onSubmit={handleSendOTP} className="flex flex-col gap-4">
                    <Input
                      label="Bhubaneswar Mobile Number"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      leftIcon={<Phone className="w-4 h-4" />}
                    />
                    <Button type="submit" size="lg" className="w-full mt-2 font-bold">
                      Get 4-Digit OTP
                    </Button>
                  </form>
                ) : (
                  <form onSubmit={handleVerifyOTP} className="flex flex-col gap-4">
                    <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-xs text-emerald-400 text-center font-medium">
                      OTP sent to {phone}. (Use test code: 1234)
                    </div>
                    <Input
                      label="Enter 4-Digit OTP"
                      type="text"
                      maxLength={4}
                      placeholder="1234"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      leftIcon={<Shield className="w-4 h-4" />}
                    />
                    <Button type="submit" size="lg" isLoading={isLoading} className="w-full font-bold">
                      Verify & Log In
                    </Button>
                  </form>
                )}
              </div>
            )}

            <div className="text-center text-xs text-slate-400 pt-2 border-t border-slate-800">
              Don't have an account?{" "}
              <Link href="/auth/signup" className="text-brand-orange font-bold hover:underline">
                Sign up as Rider
              </Link>{" "}
              or{" "}
              <Link href="/driver/register" className="text-brand-pink font-bold hover:underline">
                Register as Driver
              </Link>
            </div>
          </GlassCard>
        </div>
      </main>

      <Footer />
    </div>
  );
}
