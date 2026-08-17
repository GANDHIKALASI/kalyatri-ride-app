"use client";

import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet";
import L from "leaflet";

// Custom Leaflet Markers with Leaflet SVG Icons
const createCustomIcon = (color: string, label: string) => {
  return L.divIcon({
    className: "custom-leaflet-marker",
    html: `
      <div style="
        background: ${color};
        width: 32px;
        height: 32px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: bold;
        font-size: 11px;
        box-shadow: 0 0 15px ${color};
        border: 2px solid white;
      ">
        ${label}
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
};

const pickupIcon = createCustomIcon("#FF5E1A", "PICK");
const dropIcon = createCustomIcon("#7000FF", "DROP");
const driverIcon = createCustomIcon("#00E5FF", "🚗");

function MapController({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

interface LiveMapInnerProps {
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

export default function LiveMapInner({
  pickupLat = 20.2678, // Master Canteen, Bhubaneswar
  pickupLng = 85.8398,
  dropLat,
  dropLng,
  driverLat,
  driverLng,
  pickupName = "Pickup Location",
  dropName = "Dropoff Location",
  zoom = 13,
  onSelectLocation,
}: LiveMapInnerProps) {
  const center: [number, number] = [pickupLat, pickupLng];

  const positions: [number, number][] = [];
  if (pickupLat && pickupLng) positions.push([pickupLat, pickupLng]);
  if (driverLat && driverLng) positions.push([driverLat, driverLng]);
  if (dropLat && dropLng) positions.push([dropLat, dropLng]);

  return (
    <div className="w-full h-full min-h-[350px] relative rounded-2xl overflow-hidden border border-slate-700/50 shadow-inner">
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={false}
        className="w-full h-full dark-tiles z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapController center={center} zoom={zoom} />

        {pickupLat && pickupLng && (
          <Marker position={[pickupLat, pickupLng]} icon={pickupIcon}>
            <Popup className="custom-popup">
              <div className="font-bold text-slate-900">{pickupName}</div>
            </Popup>
          </Marker>
        )}

        {dropLat && dropLng && (
          <Marker position={[dropLat, dropLng]} icon={dropIcon}>
            <Popup className="custom-popup">
              <div className="font-bold text-slate-900">{dropName}</div>
            </Popup>
          </Marker>
        )}

        {driverLat && driverLng && (
          <Marker position={[driverLat, driverLng]} icon={driverIcon}>
            <Popup className="custom-popup">
              <div className="font-bold text-slate-900">KALYATRI Driver</div>
            </Popup>
          </Marker>
        )}

        {positions.length >= 2 && (
          <Polyline
            positions={positions}
            pathOptions={{ color: "#FF5E1A", weight: 4, dashArray: "8, 8", opacity: 0.9 }}
          />
        )}
      </MapContainer>
    </div>
  );
}
