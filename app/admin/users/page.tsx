"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { GlassCard } from "@/components/ui/GlassCard";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { formatCurrency } from "@/lib/utils";
import { Search, UserCheck, UserX, Shield } from "lucide-react";

interface AdminUserItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  wallet_balance: number;
  status: "active" | "suspended";
}

const MOCK_USERS: AdminUserItem[] = [
  {
    id: "rider-101",
    name: "Soumya Ranjan",
    email: "rider@kalyatri.in",
    phone: "+919876543210",
    role: "rider",
    wallet_balance: 450.0,
    status: "active",
  },
  {
    id: "driver-202",
    name: "Subhashish Sahoo",
    email: "driver@kalyatri.in",
    phone: "+919123456789",
    role: "driver",
    wallet_balance: 1280.0,
    status: "active",
  },
  {
    id: "admin-303",
    name: "Bhubaneswar Admin",
    email: "admin@kalyatri.in",
    phone: "+919900112233",
    role: "admin",
    wallet_balance: 50000.0,
    status: "active",
  },
];

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUserItem[]>(MOCK_USERS);
  const [search, setSearch] = useState("");

  const toggleUserStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, status: u.status === "active" ? "suspended" : "active" } : u
      )
    );
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.phone.includes(search)
  );

  return (
    <div className="min-h-screen flex flex-col bg-brand-dark">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="font-display text-3xl font-extrabold text-white">
              User Account Management
            </h1>
            <p className="text-xs text-slate-400">
              Directory of riders, drivers, and platform admins across Bhubaneswar.
            </p>
          </div>

          <div className="w-full sm:w-72">
            <Input
              placeholder="Search user name, email, or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              leftIcon={<Search className="w-4 h-4" />}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {filteredUsers.map((u) => (
            <GlassCard key={u.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-brand flex items-center justify-center text-white font-bold">
                  {u.name.charAt(0)}
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">{u.name}</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-brand-orange bg-brand-orange/10 px-2 py-0.5 rounded">
                      {u.role}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400">{u.email} • {u.phone}</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-emerald-400">
                  Wallet: {formatCurrency(u.wallet_balance)}
                </span>
                <Button
                  size="sm"
                  variant={u.status === "active" ? "danger" : "success"}
                  onClick={() => toggleUserStatus(u.id)}
                  className="font-bold text-xs"
                >
                  {u.status === "active" ? "Suspend Account" : "Reactivate"}
                </Button>
              </div>
            </GlassCard>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
