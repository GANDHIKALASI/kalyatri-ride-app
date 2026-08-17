"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabase/client";

export type UserRole = "rider" | "driver" | "admin";
export type DriverStatus = "pending" | "verified" | "rejected" | "suspended";

export interface UserProfile {
  id: string;
  role: UserRole;
  name: string;
  phone: string;
  email: string;
  wallet_balance: number;
  rating: number;
  referral_code?: string;
  status: "active" | "suspended";
}

export interface DriverProfile {
  user_id: string;
  vehicle_type: "bike" | "auto" | "car";
  vehicle_number: string;
  license_url?: string;
  rc_url?: string;
  status: DriverStatus;
  is_online: boolean;
  current_lat: number;
  current_lng: number;
}

interface AuthContextType {
  user: UserProfile | null;
  driverProfile: DriverProfile | null;
  isLoading: boolean;
  language: "en" | "or"; // English / Odia stub
  setLanguage: (lang: "en" | "or") => void;
  loginWithEmail: (email: string, role?: UserRole) => Promise<boolean>;
  signupRider: (data: { name: string; email: string; phone: string }) => Promise<boolean>;
  registerDriver: (data: {
    name: string;
    email: string;
    phone: string;
    vehicle_type: "bike" | "auto" | "car";
    vehicle_number: string;
    license_url?: string;
    rc_url?: string;
  }) => Promise<boolean>;
  logout: () => void;
  topupWallet: (amount: number, method?: string) => void;
  toggleDriverOnline: () => void;
  updateDriverLocation: (lat: number, lng: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Initial Bhubaneswar mock profiles for default preview
const DEFAULT_RIDER: UserProfile = {
  id: "rider-101",
  role: "rider",
  name: "Soumya Ranjan",
  phone: "+919876543210",
  email: "rider@kalyatri.in",
  wallet_balance: 450.00,
  rating: 4.9,
  referral_code: "KALYA-SR101",
  status: "active",
};

const DEFAULT_DRIVER_USER: UserProfile = {
  id: "driver-202",
  role: "driver",
  name: "Subhashish Sahoo",
  phone: "+919123456789",
  email: "driver@kalyatri.in",
  wallet_balance: 1280.00,
  rating: 4.85,
  status: "active",
};

const DEFAULT_DRIVER_PROFILE: DriverProfile = {
  user_id: "driver-202",
  vehicle_type: "auto",
  vehicle_number: "OD-02-AK-4589",
  status: "verified",
  is_online: true,
  current_lat: 20.2700,
  current_lng: 85.8350,
};

const DEFAULT_ADMIN: UserProfile = {
  id: "admin-303",
  role: "admin",
  name: "Bhubaneswar Admin",
  phone: "+919900112233",
  email: "admin@kalyatri.in",
  wallet_balance: 50000.00,
  rating: 5.0,
  status: "active",
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [driverProfile, setDriverProfile] = useState<DriverProfile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [language, setLanguage] = useState<"en" | "or">("en");

  useEffect(() => {
    // Check saved session in localStorage
    const savedUser = localStorage.getItem("kalyatri_user");
    const savedDriver = localStorage.getItem("kalyatri_driver");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    } else {
      // Default to rider for easy inspection
      setUser(DEFAULT_RIDER);
      localStorage.setItem("kalyatri_user", JSON.stringify(DEFAULT_RIDER));
    }

    if (savedDriver) {
      setDriverProfile(JSON.parse(savedDriver));
    } else {
      setDriverProfile(DEFAULT_DRIVER_PROFILE);
      localStorage.setItem("kalyatri_driver", JSON.stringify(DEFAULT_DRIVER_PROFILE));
    }

    setIsLoading(false);
  }, []);

  const saveUserState = (u: UserProfile | null) => {
    setUser(u);
    if (u) localStorage.setItem("kalyatri_user", JSON.stringify(u));
    else localStorage.removeItem("kalyatri_user");
  };

  const saveDriverState = (d: DriverProfile | null) => {
    setDriverProfile(d);
    if (d) localStorage.setItem("kalyatri_driver", JSON.stringify(d));
    else localStorage.removeItem("kalyatri_driver");
  };

  const loginWithEmail = async (email: string, role: UserRole = "rider"): Promise<boolean> => {
    setIsLoading(true);
    if (role === "admin" || email.includes("admin")) {
      saveUserState(DEFAULT_ADMIN);
    } else if (role === "driver" || email.includes("driver")) {
      saveUserState(DEFAULT_DRIVER_USER);
      saveDriverState(DEFAULT_DRIVER_PROFILE);
    } else {
      saveUserState(DEFAULT_RIDER);
    }
    setIsLoading(false);
    return true;
  };

  const signupRider = async (data: { name: string; email: string; phone: string }): Promise<boolean> => {
    const newUser: UserProfile = {
      id: "rider-" + Math.floor(1000 + Math.random() * 9000),
      role: "rider",
      name: data.name,
      email: data.email,
      phone: data.phone,
      wallet_balance: 100.0, // Sign up bonus
      rating: 5.0,
      referral_code: `KALYA-${data.name.substring(0, 2).toUpperCase()}${Math.floor(100 + Math.random() * 900)}`,
      status: "active",
    };

    if (isSupabaseConfigured()) {
      await supabase.from("users").insert(newUser);
    }

    saveUserState(newUser);
    return true;
  };

  const registerDriver = async (data: {
    name: string;
    email: string;
    phone: string;
    vehicle_type: "bike" | "auto" | "car";
    vehicle_number: string;
    license_url?: string;
    rc_url?: string;
  }): Promise<boolean> => {
    const newUserId = "driver-" + Math.floor(1000 + Math.random() * 9000);
    const newUser: UserProfile = {
      id: newUserId,
      role: "driver",
      name: data.name,
      email: data.email,
      phone: data.phone,
      wallet_balance: 0.0,
      rating: 5.0,
      status: "active",
    };

    const newDriver: DriverProfile = {
      user_id: newUserId,
      vehicle_type: data.vehicle_type,
      vehicle_number: data.vehicle_number,
      license_url: data.license_url || "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400",
      rc_url: data.rc_url || "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400",
      status: "verified", // auto-verified for smooth demo experience
      is_online: true,
      current_lat: 20.2700,
      current_lng: 85.8350,
    };

    if (isSupabaseConfigured()) {
      await supabase.from("users").insert(newUser);
      await supabase.from("drivers").insert(newDriver);
    }

    saveUserState(newUser);
    saveDriverState(newDriver);
    return true;
  };

  const logout = () => {
    saveUserState(null);
    saveDriverState(null);
  };

  const topupWallet = (amount: number) => {
    if (!user) return;
    const updated = { ...user, wallet_balance: user.wallet_balance + amount };
    saveUserState(updated);
  };

  const toggleDriverOnline = () => {
    if (!driverProfile) return;
    const updated = { ...driverProfile, is_online: !driverProfile.is_online };
    saveDriverState(updated);
  };

  const updateDriverLocation = (lat: number, lng: number) => {
    if (!driverProfile) return;
    const updated = { ...driverProfile, current_lat: lat, current_lng: lng };
    saveDriverState(updated);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        driverProfile,
        isLoading,
        language,
        setLanguage,
        loginWithEmail,
        signupRider,
        registerDriver,
        logout,
        topupWallet,
        toggleDriverOnline,
        updateDriverLocation,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
