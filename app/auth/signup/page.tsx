"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Car, User, Mail, Phone, Gift, ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { GlassCard } from "@/components/ui/GlassCard";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";

export default function SignupPage() {
  const router = useRouter();
  const { signupRider } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [referral, setReferral] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;
    setIsLoading(true);

    await signupRider({ name, email, phone });

    setIsLoading(false);
    router.push("/rider");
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
                Create Rider Account
              </h2>
              <p className="text-xs text-slate-400">
                Get ₹100 instant wallet bonus upon registration in Bhubaneswar!
              </p>
            </div>

            <form onSubmit={handleSignup} className="flex flex-col gap-4">
              <Input
                label="Full Name"
                type="text"
                placeholder="Soumya Ranjan"
                value={name}
                onChange={(e) => setName(e.target.value)}
                leftIcon={<User className="w-4 h-4" />}
                required
              />

              <Input
                label="Email Address"
                type="email"
                placeholder="soumya@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                leftIcon={<Mail className="w-4 h-4" />}
                required
              />

              <Input
                label="Bhubaneswar Phone Number"
                type="tel"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                leftIcon={<Phone className="w-4 h-4" />}
                required
              />

              <Input
                label="Referral Code (Optional)"
                type="text"
                placeholder="KALYA-SR101"
                value={referral}
                onChange={(e) => setReferral(e.target.value)}
                leftIcon={<Gift className="w-4 h-4 text-brand-pink" />}
              />

              <Button
                type="submit"
                size="lg"
                isLoading={isLoading}
                rightIcon={<ArrowRight className="w-4 h-4" />}
                className="w-full mt-2 font-bold"
              >
                Sign Up & Claim ₹100 Bonus
              </Button>
            </form>

            <div className="text-center text-xs text-slate-400 pt-2 border-t border-slate-800">
              Already registered?{" "}
              <Link href="/auth/login" className="text-brand-orange font-bold hover:underline">
                Log In
              </Link>
            </div>
          </GlassCard>
        </div>
      </main>

      <Footer />
    </div>
  );
}
