import React from "react";
import Link from "next/link";
import { Car, Heart, ShieldCheck, PhoneCall, MapPin } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-slate-950 border-t border-slate-900 py-12 px-4 sm:px-6 lg:px-8 mt-auto text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-brand flex items-center justify-center text-white">
              <Car className="w-4 h-4" />
            </div>
            <span className="font-display font-bold text-lg text-white">KALYATRI</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Bhubaneswar's premier ride-hailing platform. Fast, safe, transparent rides connecting Master Canteen, KIIT, Patia, Airport, and beyond.
          </p>
        </div>

        <div>
          <h5 className="text-white font-semibold text-xs tracking-wider uppercase mb-3">Quick Navigation</h5>
          <ul className="space-y-2 text-xs">
            <li><Link href="/rider" className="hover:text-brand-orange transition-colors">Book a Ride</Link></li>
            <li><Link href="/driver" className="hover:text-brand-orange transition-colors">Become a Driver Partner</Link></li>
            <li><Link href="/admin" className="hover:text-brand-orange transition-colors">Admin Dashboard</Link></li>
            <li><Link href="/rider/wallet" className="hover:text-brand-orange transition-colors">Wallet & Payments</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="text-white font-semibold text-xs tracking-wider uppercase mb-3">Safety & Trust</h5>
          <ul className="space-y-2 text-xs">
            <li className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> OTP Verified Trips</li>
            <li className="flex items-center gap-1.5"><PhoneCall className="w-3.5 h-3.5 text-brand-orange" /> 24/7 Bhubaneswar SOS Helpline</li>
            <li className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-brand-purple" /> Realtime GPS Route Tracking</li>
          </ul>
        </div>

        <div>
          <h5 className="text-white font-semibold text-xs tracking-wider uppercase mb-3">Bhubaneswar Support</h5>
          <p className="text-xs text-slate-400 mb-1">Station Square, Master Canteen, Bhubaneswar, Odisha - 751001</p>
          <p className="text-xs text-slate-300 font-medium">Helpline: +91 674 255 9900</p>
          <p className="text-xs text-slate-300 font-medium">Email: support@kalyatri.in</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
        <p>© 2026 KALYATRI Mobility Technologies Inc. Built for Bhubaneswar with pride.</p>
        <p className="flex items-center gap-1">
          Made with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> for Smart City Bhubaneswar
        </p>
      </div>
    </footer>
  );
};
