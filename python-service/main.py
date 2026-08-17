import math
from typing import List, Optional
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(
    title="KALYATRI Computational Service",
    description="Python microservice for Fare Estimation, Dynamic Surge Pricing, ETA Calculation & Ride Matching for Bhubaneswar",
    version="1.0.0"
)

# Enable CORS for Next.js frontend calls
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- MODELS ---
class FareEstimateRequest(BaseModel):
    pickup_lat: float = Field(..., example=20.2961)
    pickup_lng: float = Field(..., example=85.8245)
    drop_lat: float = Field(..., example=20.3533)
    drop_lng: float = Field(..., example=85.8189)
    vehicle_type: Optional[str] = Field("auto", example="auto")
    active_requests: int = Field(5, description="Current active ride requests in Bhubaneswar")
    available_drivers: int = Field(4, description="Current active online drivers in Bhubaneswar")

class VehicleOptionEstimate(BaseModel):
    vehicle_type: str
    fare: float
    distance_km: float
    eta_minutes: int
    surge_multiplier: float
    base_fare: float
    per_km_rate: float

class FareEstimateResponse(BaseModel):
    distance_km: float
    surge_multiplier: float
    estimates: List[VehicleOptionEstimate]

class DriverLocation(BaseModel):
    driver_id: str
    name: str
    vehicle_type: str
    lat: float
    lng: float
    rating: float

class MatchDriverRequest(BaseModel):
    pickup_lat: float
    pickup_lng: float
    vehicle_type: str
    drivers: List[DriverLocation]

class MatchDriverResponse(BaseModel):
    matched: bool
    matched_driver: Optional[DriverLocation] = None
    distance_km: Optional[float] = None
    eta_minutes: Optional[int] = None

# --- HAVERSINE DISTANCE HELPER ---
def haversine_distance(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    """Calculate the great circle distance in kilometers between two points on Earth."""
    R = 6371.0  # Earth radius in km
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = (math.sin(dlat / 2.0) ** 2 +
         math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon / 2.0) ** 2)
    c = 2.0 * math.atan2(math.sqrt(a), math.sqrt(1.0 - a))
    distance = R * c
    return round(distance, 2)

# --- PRICING CONFIGURATION ---
PRICING_CONFIG = {
    "bike": {"base": 20.0, "per_km": 8.0, "min_fare": 30.0, "avg_speed_kmh": 28.0},
    "auto": {"base": 30.0, "per_km": 12.0, "min_fare": 40.0, "avg_speed_kmh": 22.0},
    "car": {"base": 50.0, "per_km": 18.0, "min_fare": 80.0, "avg_speed_kmh": 32.0}
}

# --- SURGE PRICING LOGIC ---
def calculate_surge_multiplier(active_requests: int, available_drivers: int) -> float:
    if available_drivers <= 0:
        return 2.5
    ratio = active_requests / float(available_drivers)
    if ratio < 1.0:
        return 1.0
    elif ratio < 1.5:
        return 1.2
    elif ratio < 2.0:
        return 1.5
    elif ratio < 3.0:
        return 1.8
    else:
        return 2.5

# --- ENDPOINTS ---
@app.get("/")
def health_check():
    return {
        "status": "online",
        "service": "KALYATRI Python Microservice",
        "location": "Bhubaneswar, Odisha",
        "version": "1.0.0"
    }

@app.get("/api/pricing/surge")
def get_surge_multiplier(active_requests: int = 5, available_drivers: int = 4):
    multiplier = calculate_surge_multiplier(active_requests, available_drivers)
    return {
        "active_requests": active_requests,
        "available_drivers": available_drivers,
        "surge_multiplier": multiplier,
        "is_surge": multiplier > 1.0
    }

@app.post("/api/pricing/estimate", response_model=FareEstimateResponse)
def estimate_fare(req: FareEstimateRequest):
    distance = haversine_distance(req.pickup_lat, req.pickup_lng, req.drop_lat, req.drop_lng)
    # Minimum route distance buffer (road multiplier approx 1.25x haversine)
    road_distance = max(0.5, round(distance * 1.25, 2))
    
    surge = calculate_surge_multiplier(req.active_requests, req.available_drivers)
    
    estimates = []
    for v_type, config in PRICING_CONFIG.items():
        base = config["base"]
        per_km = config["per_km"]
        raw_fare = (base + (road_distance * per_km)) * surge
        final_fare = round(max(config["min_fare"], raw_fare), 2)
        
        # Calculate ETA in minutes based on average speed in Bhubaneswar traffic
        travel_time_hrs = road_distance / config["avg_speed_kmh"]
        eta_mins = max(3, int(round(travel_time_hrs * 60)) + 2) # +2 min pickup buffer
        
        estimates.append(VehicleOptionEstimate(
            vehicle_type=v_type,
            fare=final_fare,
            distance_km=road_distance,
            eta_minutes=eta_mins,
            surge_multiplier=surge,
            base_fare=base,
            per_km_rate=per_km
        ))
        
    return FareEstimateResponse(
        distance_km=road_distance,
        surge_multiplier=surge,
        estimates=estimates
    )

@app.post("/api/matching/find-driver", response_model=MatchDriverResponse)
def find_nearest_driver(req: MatchDriverRequest):
    eligible = [d for d in req.drivers if d.vehicle_type.lower() == req.vehicle_type.lower()]
    if not eligible:
        return MatchDriverResponse(matched=False)
        
    # Sort by distance to pickup point
    driver_distances = []
    for driver in eligible:
        dist = haversine_distance(req.pickup_lat, req.pickup_lng, driver.lat, driver.lng)
        driver_distances.append((dist, driver))
        
    driver_distances.sort(key=lambda x: x[0])
    closest_dist, closest_driver = driver_distances[0]
    
    eta = max(1, int(round((closest_dist / 25.0) * 60)))
    
    return MatchDriverResponse(
        matched=True,
        matched_driver=closest_driver,
        distance_km=closest_dist,
        eta_minutes=eta
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
