"use client";

import React from "react";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { SafetyTrust } from "@/components/landing/SafetyTrust";
import { InRideChat } from "@/components/chat/InRideChat";
import { ArrowRight, Car, Shield, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col bg-brand-dark text-slate-100 selection:bg-brand-orange selection:text-white">
      <Navbar />

      <main className="flex-1">
        {/* Parallax Hero Story Section */}
        <HeroSection />

        {/* 3-Step Process */}
        <HowItWorks />

        {/* Safety & Trust Banner */}
        <SafetyTrust />

        {/* Bottom Call-to-Action Story Banner */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gradient-to-r from-brand-orange/20 via-brand-pink/20 to-brand-purple/20 border-t border-slate-800">
          <div className="max-w-5xl mx-auto glass-panel p-8 sm:p-12 rounded-3xl border border-white/20 text-center flex flex-col items-center gap-6 shadow-2xl relative z-10">
            <div className="inline-flex items-center gap-2 bg-brand-orange/20 text-brand-orange px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" /> Ready for Bhubaneswar's Best Ride?
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-black text-white tracking-tight">
              Experience KALYATRI Today
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-xl font-light">
              Join thousands of daily commuters riding between Master Canteen, KIIT, Airport, and Railway Station. Fast, reliable, and 100% transparent.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Button
                size="lg"
                onClick={() => router.push("/rider")}
                rightIcon={<ArrowRight className="w-5 h-5" />}
                className="font-bold text-base px-8 py-4 shadow-2xl shadow-brand-orange/40 hover:scale-105"
              >
                Book Ride as Rider
              </Button>
              <Button
                size="lg"
                variant="secondary"
                onClick={() => router.push("/driver/register")}
                className="font-semibold text-base px-8 py-4 border-slate-700"
              >
                Sign Up as Driver
              </Button>
            </div>
          </div>
        </section>
      </main>

      <InRideChat />
      <Footer />
    </div>
  );
}
