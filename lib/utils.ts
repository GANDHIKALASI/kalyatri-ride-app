import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function generateOTP(): string {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

export function haversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Radius of Earth in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 100) / 100;
}

export const BHUBANESWAR_POIS = [
  { name: "Master Canteen Square", category: "Transit Hub", lat: 20.2678, lng: 85.8398 },
  { name: "Bhubaneswar Railway Station", category: "Transit Hub", lat: 20.2659, lng: 85.8431 },
  { name: "Biju Patnaik International Airport (BBI)", category: "Airport", lat: 20.2444, lng: 85.8178 },
  { name: "KIIT University & Square", category: "Education", lat: 20.3533, lng: 85.8189 },
  { name: "Utkal University (Vani Vihar)", category: "Education", lat: 20.2974, lng: 85.8385 },
  { name: "AIIMS Hospital", category: "Healthcare", lat: 20.2289, lng: 85.7767 },
  { name: "Esplanade One Mall", category: "Shopping", lat: 20.2882, lng: 85.8601 },
  { name: "Jayadev Vihar Square", category: "Intersection", lat: 20.3012, lng: 85.8264 },
  { name: "Khandagiri Caves", category: "Tourism", lat: 20.2604, lng: 85.7865 },
  { name: "Lingaraj Temple", category: "Heritage", lat: 20.2382, lng: 85.8336 },
  { name: "Infocity IT Park", category: "Business", lat: 20.3588, lng: 85.8142 },
];
