"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  AdminStaff,
  AdminUserRecord,
  AuditLogEntry,
  CatalogProduct,
  EmergencyContact,
  FamilyMember,
  JourneyRecord,
  PaymentTransaction,
  PlatformNotification,
  QRScanLog,
  QRTag,
  SOSIncident,
  SafetyDevice,
  UserProfile,
  Vehicle,
} from "@/types/safety";
import {
  initialAdminStaff,
  initialAdminUsers,
  initialAuditLogs,
  initialCatalogProducts,
  initialDevices,
  initialEmergencyContacts,
  initialFamilyMembers,
  initialJourneys,
  initialNotifications,
  initialPayments,
  initialQRScanLogs,
  initialQRTags,
  initialSOSIncidents,
  initialUserProfile,
  initialVehicles,
} from "@/data/mockData";

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: "info" | "success" | "warning" | "danger";
}

interface DemoContextValue {
  customerLoggedIn: boolean;
  adminLoggedIn: boolean;
  setCustomerLoggedIn: (v: boolean) => void;
  setAdminLoggedIn: (v: boolean) => void;

  userProfile: UserProfile;
  updateUserProfile: (patch: Partial<UserProfile>) => void;

  familyMembers: FamilyMember[];
  setFamilyMembers: React.Dispatch<React.SetStateAction<FamilyMember[]>>;

  emergencyContacts: EmergencyContact[];
  setEmergencyContacts: React.Dispatch<React.SetStateAction<EmergencyContact[]>>;

  journeys: JourneyRecord[];
  sosIncidents: SOSIncident[];
  setSosIncidents: React.Dispatch<React.SetStateAction<SOSIncident[]>>;
  activeCustomerSosId: string | null;
  triggerDemoSOS: (triggerType?: SOSIncident["triggerType"], note?: string) => void;
  resolveDemoSOS: (id: string, status: "Resolved" | "Cancelled") => void;

  qrTags: QRTag[];
  setQrTags: React.Dispatch<React.SetStateAction<QRTag[]>>;
  qrScanLogs: QRScanLog[];
  addQRScanLog: (log: QRScanLog) => void;

  vehicles: Vehicle[];
  setVehicles: React.Dispatch<React.SetStateAction<Vehicle[]>>;

  devices: SafetyDevice[];
  setDevices: React.Dispatch<React.SetStateAction<SafetyDevice[]>>;

  notifications: PlatformNotification[];
  setNotifications: React.Dispatch<React.SetStateAction<PlatformNotification[]>>;
  pushDemoNotification: (n: Omit<PlatformNotification, "id" | "timestamp" | "read">) => void;

  adminUsers: AdminUserRecord[];
  setAdminUsers: React.Dispatch<React.SetStateAction<AdminUserRecord[]>>;

  products: CatalogProduct[];
  setProducts: React.Dispatch<React.SetStateAction<CatalogProduct[]>>;

  payments: PaymentTransaction[];
  setPayments: React.Dispatch<React.SetStateAction<PaymentTransaction[]>>;

  adminStaff: AdminStaff[];
  setAdminStaff: React.Dispatch<React.SetStateAction<AdminStaff[]>>;

  auditLogs: AuditLogEntry[];
  addAuditLog: (entry: Omit<AuditLogEntry, "id" | "timestamp">) => void;

  toasts: ToastMessage[];
  showToast: (title: string, description?: string, variant?: ToastMessage["variant"]) => void;
  dismissToast: (id: string) => void;
  resetDemoState: () => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

const STORAGE_KEY = "aegispulse_demo_state_v1";

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [customerLoggedIn, setCustomerLoggedIn] = useState(true);
  const [adminLoggedIn, setAdminLoggedIn] = useState(true);
  const [userProfile, setUserProfile] = useState<UserProfile>(initialUserProfile);
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>(initialFamilyMembers);
  const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContact[]>(initialEmergencyContacts);
  const [journeys] = useState<JourneyRecord[]>(initialJourneys);
  const [sosIncidents, setSosIncidents] = useState<SOSIncident[]>(initialSOSIncidents);
  const [activeCustomerSosId, setActiveCustomerSosId] = useState<string | null>(null);
  const [qrTags, setQrTags] = useState<QRTag[]>(initialQRTags);
  const [qrScanLogs, setQrScanLogs] = useState<QRScanLog[]>(initialQRScanLogs);
  const [vehicles, setVehicles] = useState<Vehicle[]>(initialVehicles);
  const [devices, setDevices] = useState<SafetyDevice[]>(initialDevices);
  const [notifications, setNotifications] = useState<PlatformNotification[]>(initialNotifications);
  const [adminUsers, setAdminUsers] = useState<AdminUserRecord[]>(initialAdminUsers);
  const [products, setProducts] = useState<CatalogProduct[]>(initialCatalogProducts);
  const [payments, setPayments] = useState<PaymentTransaction[]>(initialPayments);
  const [adminStaff, setAdminStaff] = useState<AdminStaff[]>(initialAdminStaff);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(initialAuditLogs);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.userProfile) setUserProfile(parsed.userProfile);
        if (parsed.familyMembers) setFamilyMembers(parsed.familyMembers);
        if (parsed.emergencyContacts) setEmergencyContacts(parsed.emergencyContacts);
        if (parsed.qrTags) setQrTags(parsed.qrTags);
        if (parsed.vehicles) setVehicles(parsed.vehicles);
        if (parsed.devices) setDevices(parsed.devices);
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          userProfile,
          familyMembers,
          emergencyContacts,
          qrTags,
          vehicles,
          devices,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, [hydrated, userProfile, familyMembers, emergencyContacts, qrTags, vehicles, devices]);

  const showToast = (
    title: string,
    description?: string,
    variant: ToastMessage["variant"] = "info"
  ) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, title, description, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const updateUserProfile = (patch: Partial<UserProfile>) => {
    setUserProfile((prev) => ({ ...prev, ...patch }));
  };

  const pushDemoNotification = (n: Omit<PlatformNotification, "id" | "timestamp" | "read">) => {
    const item: PlatformNotification = {
      ...n,
      id: `NTF-${Date.now().toString().slice(-4)}`,
      timestamp: "Just now",
      read: false,
    };
    setNotifications((prev) => [item, ...prev]);
  };

  const addAuditLog = (entry: Omit<AuditLogEntry, "id" | "timestamp">) => {
    const now = new Date().toISOString().replace("T", " ").slice(0, 19);
    setAuditLogs((prev) => [
      { ...entry, id: `LOG-${Date.now().toString().slice(-4)}`, timestamp: now },
      ...prev,
    ]);
  };

  const triggerDemoSOS = (
    triggerType: SOSIncident["triggerType"] = "Manual SOS",
    note = "Simulated SOS alert triggered from Customer Portal."
  ) => {
    const newId = `SOS-${Math.floor(4100 + Math.random() * 899)}`;
    const newSos: SOSIncident = {
      id: newId,
      userId: userProfile.id,
      userName: userProfile.name,
      triggerType,
      status: "Active",
      severity: "Critical",
      location: "Indiranagar 100ft Rd, Bengaluru",
      coords: "12.9784° N, 77.6408° E",
      triggeredAt: "Just now (Demo)",
      notifiedContacts: emergencyContacts.length,
      recordingDurationSec: 15,
      notes: note,
    };
    setSosIncidents((prev) => [newSos, ...prev]);
    setActiveCustomerSosId(newId);
    setFamilyMembers((prev) =>
      prev.map((m) => (m.id === "FAM-01" ? { ...m, status: "sos" } : m))
    );
    pushDemoNotification({
      title: `DEMO SOS Triggered (${newId})`,
      message: `Simulated ${triggerType} broadcast to ${emergencyContacts.length} emergency contacts.`,
      category: "SOS",
      channel: "WhatsApp",
    });
    showToast(
      `Demo SOS Active (${newId})`,
      "Simulated emergency broadcast & live location sharing enabled.",
      "danger"
    );
  };

  const resolveDemoSOS = (id: string, status: "Resolved" | "Cancelled") => {
    setSosIncidents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status, resolvedAt: "Just now (Demo)" } : s))
    );
    if (activeCustomerSosId === id) {
      setActiveCustomerSosId(null);
      setFamilyMembers((prev) =>
        prev.map((m) => (m.id === "FAM-01" ? { ...m, status: "safe" } : m))
      );
    }
    showToast(`Demo SOS ${status}`, `Incident ${id} marked as ${status}.`, "success");
  };

  const addQRScanLog = (log: QRScanLog) => {
    setQrScanLogs((prev) => [log, ...prev]);
  };

  const resetDemoState = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUserProfile(initialUserProfile);
    setFamilyMembers(initialFamilyMembers);
    setEmergencyContacts(initialEmergencyContacts);
    setSosIncidents(initialSOSIncidents);
    setActiveCustomerSosId(null);
    setQrTags(initialQRTags);
    setQrScanLogs(initialQRScanLogs);
    setVehicles(initialVehicles);
    setDevices(initialDevices);
    setNotifications(initialNotifications);
    setAdminUsers(initialAdminUsers);
    setProducts(initialCatalogProducts);
    setPayments(initialPayments);
    setAdminStaff(initialAdminStaff);
    setAuditLogs(initialAuditLogs);
    showToast("Demo State Reset", "All prototype data restored to defaults.", "info");
  };

  return (
    <DemoContext.Provider
      value={{
        customerLoggedIn,
        adminLoggedIn,
        setCustomerLoggedIn,
        setAdminLoggedIn,
        userProfile,
        updateUserProfile,
        familyMembers,
        setFamilyMembers,
        emergencyContacts,
        setEmergencyContacts,
        journeys,
        sosIncidents,
        setSosIncidents,
        activeCustomerSosId,
        triggerDemoSOS,
        resolveDemoSOS,
        qrTags,
        setQrTags,
        qrScanLogs,
        addQRScanLog,
        vehicles,
        setVehicles,
        devices,
        setDevices,
        notifications,
        setNotifications,
        pushDemoNotification,
        adminUsers,
        setAdminUsers,
        products,
        setProducts,
        payments,
        setPayments,
        adminStaff,
        setAdminStaff,
        auditLogs,
        addAuditLog,
        toasts,
        showToast,
        dismissToast,
        resetDemoState,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used within DemoProvider");
  return ctx;
}
