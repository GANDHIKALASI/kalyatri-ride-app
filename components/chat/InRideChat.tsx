"use client";

import React, { useState } from "react";
import { MessageSquare, Send, X } from "lucide-react";
import { useRide } from "@/context/RideContext";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";

export const InRideChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMsg, setInputMsg] = useState("");
  const { chatMessages, sendChatMessage, activeRide } = useRide();
  const { user } = useAuth();

  if (!activeRide || activeRide.status === "idle" || activeRide.status === "completed") {
    return null;
  }

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim() || !user) return;
    sendChatMessage(inputMsg, user.name, user.id);
    setInputMsg("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="relative bg-gradient-brand text-white p-4 rounded-full shadow-2xl hover:scale-105 transition-all duration-200 flex items-center justify-center group"
        >
          <MessageSquare className="w-6 h-6" />
          {chatMessages.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-emerald-500 text-xs text-white font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-slate-900">
              {chatMessages.length}
            </span>
          )}
        </button>
      ) : (
        <div className="w-80 sm:w-96 glass-panel border border-slate-700/80 rounded-2xl shadow-2xl flex flex-col h-96 overflow-hidden animate-scaleUp">
          <div className="bg-slate-900/90 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></div>
              <h4 className="text-sm font-semibold text-white">
                Live Chat with {user?.role === "rider" ? activeRide.driver_name || "Driver" : activeRide.rider_name}
              </h4>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3">
            {chatMessages.length === 0 ? (
              <p className="text-xs text-slate-400 text-center my-auto">
                No messages yet. Send a message to communicate!
              </p>
            ) : (
              chatMessages.map((msg) => {
                const isMe = msg.sender_id === user?.id;
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}
                  >
                    <span className="text-[10px] text-slate-400 mb-0.5">{msg.sender_name}</span>
                    <div
                      className={`max-w-[80%] px-3.5 py-2 rounded-2xl text-xs ${
                        isMe
                          ? "bg-brand-orange text-white rounded-br-none"
                          : "bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700"
                      }`}
                    >
                      {msg.message}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <form onSubmit={handleSend} className="p-3 bg-slate-900/90 border-t border-slate-800 flex gap-2">
            <input
              type="text"
              placeholder="Type message..."
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              className="flex-1 bg-slate-800/80 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-orange"
            />
            <Button type="submit" size="sm" className="rounded-xl px-3">
              <Send className="w-3.5 h-3.5" />
            </Button>
          </form>
        </div>
      )}
    </div>
  );
};
