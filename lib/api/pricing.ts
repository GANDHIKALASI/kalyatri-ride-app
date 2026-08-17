import { haversineDistance } from "../utils";

export interface VehicleFareEstimate {
  vehicle_type: "bike" | "auto" | "car";
  fare: number;
  distance_km: number;
  eta_minutes: number;
  surge_multiplier: number;
  base_fare: number;
  per_km_rate: number;
}

export interface EstimateFareResponse {
  distance_km: number;
  surge_multiplier: number;
  estimates: VehicleFareEstimate[];
}

const PYTHON_SERVICE_URL = process.env.NEXT_PUBLIC_PYTHON_SERVICE_URL || "http://localhost:8000";

export async function getFareEstimateFromPython(
  pickupLat: number,
  pickupLng: number,
  dropLat: number,
  dropLng: number,
  activeRequests = 6,
  availableDrivers = 4
): Promise<EstimateFareResponse> {
  try {
    const res = await fetch(`${PYTHON_SERVICE_URL}/api/pricing/estimate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        pickup_lat: pickupLat,
        pickup_lng: pickupLng,
        drop_lat: dropLat,
        drop_lng: dropLng,
        active_requests: activeRequests,
        available_drivers: availableDrivers,
      }),
    });

    if (res.ok) {
      const data: EstimateFareResponse = await res.json();
      return data;
    }
  } catch (err) {
    console.warn("Python microservice offline, using client fallback calculation:", err);
  }

  // Client-side fallback calculation matching Python service logic
  const rawDist = haversineDistance(pickupLat, pickupLng, dropLat, dropLng);
  const roadDist = Math.max(0.5, Math.round(rawDist * 1.25 * 100) / 100);
  const surge = availableDrivers <= 0 ? 2.5 : Math.min(2.5, Math.max(1.0, activeRequests / (availableDrivers || 1)));

  const configs = [
    { type: "bike" as const, base: 20, perKm: 8, minFare: 30, speed: 28 },
    { type: "auto" as const, base: 30, perKm: 12, minFare: 40, speed: 22 },
    { type: "car" as const, base: 50, perKm: 18, minFare: 80, speed: 32 },
  ];

  const estimates: VehicleFareEstimate[] = configs.map((c) => {
    const rawFare = (c.base + roadDist * c.perKm) * surge;
    const fare = Math.max(c.minFare, Math.round(rawFare));
    const travelTimeHrs = roadDist / c.speed;
    const eta = Math.max(3, Math.round(travelTimeHrs * 60) + 2);

    return {
      vehicle_type: c.type,
      fare,
      distance_km: roadDist,
      eta_minutes: eta,
      surge_multiplier: surge,
      base_fare: c.base,
      per_km_rate: c.perKm,
    };
  });

  return {
    distance_km: roadDist,
    surge_multiplier: Math.round(surge * 100) / 100,
    estimates,
  };
}
