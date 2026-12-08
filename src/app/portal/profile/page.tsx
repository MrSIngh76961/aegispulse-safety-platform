"use client";

import React, { useState } from "react";
import { HeartPulse, Save, ShieldCheck, User } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";

export default function MyProfilePage() {
  const { userProfile, updateUserProfile, showToast } = useDemo();
  const [name, setName] = useState(userProfile.name);
  const [email, setEmail] = useState(userProfile.email);
  const [phone, setPhone] = useState(userProfile.phone);
  const [city, setCity] = useState(userProfile.city);
  const [bloodGroup, setBloodGroup] = useState(userProfile.bloodGroup);
  const [medicalNotes, setMedicalNotes] = useState(userProfile.medicalNotes);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const initials = name
      .split(" ")
      .map((p) => p[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    updateUserProfile({
      name,
      email,
      phone,
      city,
      bloodGroup,
      medicalNotes,
      avatarInitials: initials || "AM",
    });
    showToast("Profile Saved (Demo)", "Updated in local prototype storage.", "success");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">My Profile & Medical ID</h1>
        <p className="text-sm text-slate-400 mt-1">
          Manage your identity and emergency medical card shown during SOS or QR scans.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <form onSubmit={handleSave} className="lg:col-span-8 surface-card rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-semibold text-white flex items-center gap-2">
            <User className="w-4 h-4 text-blue-400" />
            Personal Information
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Mobile</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">City</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Blood Group</label>
              <select
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
              >
                {["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"].map((bg) => (
                  <option key={bg} value={bg}>
                    {bg}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              Emergency Medical Notes
            </label>
            <textarea
              rows={3}
              value={medicalNotes}
              onChange={(e) => setMedicalNotes(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white"
          >
            <Save className="w-4 h-4" />
            Save Profile Changes
          </button>
        </form>

        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-2xl p-6 bg-gradient-to-br from-blue-950/60 to-[#0d1424] border border-blue-500/30 space-y-4">
            <div className="flex items-center justify-between">
              <Badge variant="info">Emergency ID Card</Badge>
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-base font-bold text-white">
                {userProfile.avatarInitials}
              </div>
              <div>
                <p className="text-base font-semibold text-white">{name}</p>
                <p className="text-xs text-slate-400">{city}</p>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-950/70 border border-white/8 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <HeartPulse className="w-3.5 h-3.5 text-rose-400" />
                  Blood Group
                </span>
                <span className="font-bold text-rose-300">{bloodGroup}</span>
              </div>
              <p className="text-slate-300 leading-relaxed pt-1 border-t border-white/6">
                {medicalNotes}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
