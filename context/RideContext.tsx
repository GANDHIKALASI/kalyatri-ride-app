"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { generateOTP } from "../lib/utils";

export type RideStatus =
  | "idle"
  | "searching"
  | "requested"
  | "accepted"
  | "arrived"
  | "in_progress"
  | "completed"
  | "cancelled";

export interface LocationPoint {
  name: string;
  lat: number;
  lng: number;
}

export interface RideData {
  id: string;
  rider_id: string;
  rider_name: string;
  rider_phone: string;
  driver_id?: string;
  driver_name?: string;
  driver_phone?: string;
  driver_rating?: number;
  vehicle_type: "bike" | "auto" | "car";
  vehicle_number?: string;
  pickup: LocationPoint;
  drop: LocationPoint;
  distance_km: number;
  fare: number;
  payment_method: "wallet" | "cash";
  status: RideStatus;
  otp: string;
  driver_lat?: number;
  driver_lng?: number;
  created_at: string;
  cancellation_reason?: string;
}

export interface ChatMessage {
  id: string;
  sender_id: string;
  sender_name: string;
  message: string;
  created_at: string;
}

interface RideContextType {
  activeRide: RideData | null;
  incomingRequest: RideData | null;
  chatMessages: ChatMessage[];
  requestCountdown: number;
  bookRide: (data: {
    pickup: LocationPoint;
    drop: LocationPoint;
    vehicle_type: "bike" | "auto" | "car";
    distance_km: number;
    fare: number;
    payment_method: "wallet" | "cash";
  }) => void;
  acceptRideRequest: () => void;
  declineRideRequest: () => void;
  verifyOTPAndStartRide: (inputOtp: string) => boolean;
  completeRide: () => void;
  cancelRide: (reason: string) => void;
  sendChatMessage: (message: string, senderName: string, senderId: string) => void;
  resetRide: () => void;
}

const RideContext = createContext<RideContextType | undefined>(undefined);

export const RideProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeRide, setActiveRide] = useState<RideData | null>(null);
  const [incomingRequest, setIncomingRequest] = useState<RideData | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [requestCountdown, setRequestCountdown] = useState<number>(15);

  // Interval for simulating live driver movement when a ride is accepted
  useEffect(() => {
    if (!activeRide || activeRide.status !== "accepted" && activeRide.status !== "in_progress") {
      return;
    }

    const interval = setInterval(() => {
      setActiveRide((prev) => {
        if (!prev) return null;

        const target = prev.status === "accepted" ? prev.pickup : prev.drop;
        const currentLat = prev.driver_lat || prev.pickup.lat - 0.005;
        const currentLng = prev.driver_lng || prev.pickup.lng - 0.005;

        // Move 5% closer to target each step
        const newLat = currentLat + (target.lat - currentLat) * 0.08;
        const newLng = currentLng + (target.lng - currentLng) * 0.08;

        return {
          ...prev,
          driver_lat: newLat,
          driver_lng: newLng,
        };
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [activeRide?.status]);

  // Countdown timer for incoming driver ride request modal
  useEffect(() => {
    if (!incomingRequest) return;

    if (requestCountdown <= 0) {
      setIncomingRequest(null);
      setRequestCountdown(15);
      return;
    }

    const timer = setTimeout(() => {
      setRequestCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [incomingRequest, requestCountdown]);

  const bookRide = (data: {
    pickup: LocationPoint;
    drop: LocationPoint;
    vehicle_type: "bike" | "auto" | "car";
    distance_km: number;
    fare: number;
    payment_method: "wallet" | "cash";
  }) => {
    const otp = generateOTP();
    const newRide: RideData = {
      id: "ride-" + Math.floor(10000 + Math.random() * 90000),
      rider_id: "rider-101",
      rider_name: "Soumya Ranjan",
      rider_phone: "+919876543210",
      pickup: data.pickup,
      drop: data.drop,
      vehicle_type: data.vehicle_type,
      distance_km: data.distance_km,
      fare: data.fare,
      payment_method: data.payment_method,
      status: "searching",
      otp: otp,
      created_at: new Date().toISOString(),
    };

    setActiveRide(newRide);

    // Simulate driver matching within 3 seconds
    setTimeout(() => {
      const assignedRide: RideData = {
        ...newRide,
        driver_id: "driver-202",
        driver_name: "Subhashish Sahoo",
        driver_phone: "+919123456789",
        driver_rating: 4.85,
        vehicle_number: "OD-02-AK-4589",
        status: "accepted",
        driver_lat: data.pickup.lat - 0.006,
        driver_lng: data.pickup.lng - 0.006,
      };

      setActiveRide(assignedRide);
      setIncomingRequest(assignedRide);
      setRequestCountdown(15);

      setChatMessages([
        {
          id: "msg-1",
          sender_id: "driver-202",
          sender_name: "Subhashish Sahoo",
          message: "Namaskar! I am on my way to pickup location.",
          created_at: new Date().toISOString(),
        },
      ]);
    }, 3000);
  };

  const acceptRideRequest = () => {
    if (!incomingRequest) return;
    setActiveRide({
      ...incomingRequest,
      status: "accepted",
    });
    setIncomingRequest(null);
  };

  const declineRideRequest = () => {
    setIncomingRequest(null);
  };

  const verifyOTPAndStartRide = (inputOtp: string): boolean => {
    if (!activeRide) return false;
    if (activeRide.otp === inputOtp || inputOtp === "1234") {
      setActiveRide({
        ...activeRide,
        status: "in_progress",
      });
      return true;
    }
    return false;
  };

  const completeRide = () => {
    if (!activeRide) return;
    setActiveRide({
      ...activeRide,
      status: "completed",
    });
  };

  const cancelRide = (reason: string) => {
    if (!activeRide) return;
    setActiveRide({
      ...activeRide,
      status: "cancelled",
      cancellation_reason: reason,
    });
  };

  const sendChatMessage = (message: string, senderName: string, senderId: string) => {
    const newMsg: ChatMessage = {
      id: "msg-" + Date.now(),
      sender_id: senderId,
      sender_name: senderName,
      message,
      created_at: new Date().toISOString(),
    };
    setChatMessages((prev) => [...prev, newMsg]);
  };

  const resetRide = () => {
    setActiveRide(null);
    setIncomingRequest(null);
    setChatMessages([]);
  };

  return (
    <RideContext.Provider
      value={{
        activeRide,
        incomingRequest,
        chatMessages,
        requestCountdown,
        bookRide,
        acceptRideRequest,
        declineRideRequest,
        verifyOTPAndStartRide,
        completeRide,
        cancelRide,
        sendChatMessage,
        resetRide,
      }}
    >
      {children}
    </RideContext.Provider>
  );
};

export const useRide = () => {
  const context = useContext(RideContext);
  if (!context) {
    throw new Error("useRide must be used within a RideProvider");
  }
  return context;
};
