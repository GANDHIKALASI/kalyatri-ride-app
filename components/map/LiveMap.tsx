"use client";

import dynamic from "next/dynamic";
import React from "react";

const LiveMapInner = dynamic(() => import("./LiveMapInner"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[350px] bg-slate-900/80 rounded-2xl animate-pulse flex items-center justify-center border border-slate-800">
      <div className="flex flex-col items-center gap-3 text-slate-400">
        <div className="w-8 h-8 rounded-full border-2 border-brand-orange border-t-transparent animate-spin"></div>
        <span className="text-sm font-medium">Initializing Bhubaneswar Live Map...</span>
      </div>
    </div>
  ),
});

export interface LiveMapProps {
  pickupLat?: number;
  pickupLng?: number;
  dropLat?: number;
  dropLng?: number;
  driverLat?: number;
  driverLng?: number;
  pickupName?: string;
  dropName?: string;
  zoom?: number;
  interactive?: boolean;
  onSelectLocation?: (lat: number, lng: number) => void;
}

export const LiveMap: React.FC<LiveMapProps> = (props) => {
  return <LiveMapInner {...props} />;
};
