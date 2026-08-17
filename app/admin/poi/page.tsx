"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { GlassCard } from "@/components/ui/GlassCard";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { BHUBANESWAR_POIS } from "@/lib/utils";
import { MapPin, Plus, Trash2, Edit } from "lucide-react";

export default function AdminPoiPage() {
  const [poiList, setPoiList] = useState(BHUBANESWAR_POIS);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newCat, setNewCat] = useState("Landmark");
  const [newLat, setNewLat] = useState<number>(20.2961);
  const [newLng, setNewLng] = useState<number>(85.8245);

  const handleAddPoi = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName) return;
    setPoiList([
      ...poiList,
      { name: newName, category: newCat, lat: newLat, lng: newLng },
    ]);
    setNewName("");
    setIsAddModalOpen(false);
  };

  const handleDelete = (name: string) => {
    setPoiList(poiList.filter((p) => p.name !== name));
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-dark">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="font-display text-3xl font-extrabold text-white">
              Bhubaneswar POI Manager
            </h1>
            <p className="text-xs text-slate-400">
              Manage named Points of Interest (Landmarks, Colleges, Stations) feeding ride suggestion menus.
            </p>
          </div>

          <Button
            onClick={() => setIsAddModalOpen(true)}
            leftIcon={<Plus className="w-4 h-4" />}
            className="font-bold"
          >
            Add New Landmark
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {poiList.map((poi) => (
            <GlassCard key={poi.name} className="flex flex-col gap-2 p-5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-orange bg-brand-orange/10 px-2 py-0.5 rounded">
                  {poi.category}
                </span>
                <button
                  onClick={() => handleDelete(poi.name)}
                  className="text-slate-500 hover:text-red-400 p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <h3 className="font-display text-base font-bold text-white mt-1">
                {poi.name}
              </h3>

              <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono pt-1">
                <MapPin className="w-3.5 h-3.5 text-brand-purple shrink-0" />
                <span>{poi.lat}, {poi.lng}</span>
              </div>
            </GlassCard>
          ))}
        </div>
      </main>

      {/* Add POI Modal */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add Bhubaneswar Landmark">
        <form onSubmit={handleAddPoi} className="flex flex-col gap-4 text-xs">
          <Input
            label="Landmark Name"
            placeholder="Patia Square"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            required
          />

          <Input
            label="Category"
            placeholder="Transit / Education / Shopping"
            value={newCat}
            onChange={(e) => setNewCat(e.target.value)}
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Latitude"
              type="number"
              step="any"
              value={newLat}
              onChange={(e) => setNewLat(Number(e.target.value))}
            />
            <Input
              label="Longitude"
              type="number"
              step="any"
              value={newLng}
              onChange={(e) => setNewLng(Number(e.target.value))}
            />
          </div>

          <Button type="submit" className="w-full font-bold mt-2">
            Save Landmark
          </Button>
        </form>
      </Modal>

      <Footer />
    </div>
  );
}
