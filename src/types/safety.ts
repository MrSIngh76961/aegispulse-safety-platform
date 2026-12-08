export type SafetyStatus = "safe" | "moving" | "caution" | "sos" | "offline";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatarInitials: string;
  bloodGroup: string;
  city: string;
  medicalNotes: string;
  plan: "Free" | "Guardian" | "Family Pro" | "Enterprise";
  safetyScore: number;
  locationSharing: boolean;
  joinedAt: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  phone: string;
  status: SafetyStatus;
  battery: number;
  speedKmh: number;
  locationName: string;
  coords: { x: number; y: number; lat: number; lng: number };
  geofence: string;
  lastUpdated: string;
  sharingEnabled: boolean;
  avatarInitials: string;
  accentColor: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  relation: string;
  phone: string;
  email: string;
  priority: 1 | 2 | 3;
  channels: {
    whatsapp: boolean;
    sms: boolean;
    ivr: boolean;
  };
  verified: boolean;
}

export interface JourneyRecord {
  id: string;
  memberId: string;
  memberName: string;
  origin: string;
  destination: string;
  startedAt: string;
  endedAt: string;
  distanceKm: number;
  avgSpeedKmh: number;
  maxSpeedKmh: number;
  durationMin: number;
  safetyScore: number;
  mode: "Driving" | "Commute" | "Walking" | "Transit";
  status: "Completed" | "Active" | "Flagged";
  anomalyNote?: string;
}

export interface SOSIncident {
  id: string;
  userId: string;
  userName: string;
  triggerType: "Manual SOS" | "Crash Detection" | "SIM Removal" | "Geofence Breach";
  status: "Active" | "Acknowledged" | "Dispatched" | "Resolved" | "Cancelled";
  severity: "Critical" | "High" | "Medium";
  location: string;
  coords: string;
  triggeredAt: string;
  resolvedAt?: string;
  notifiedContacts: number;
  recordingDurationSec: number;
  notes: string;
}

export interface QRTag {
  id: string;
  code: string;
  label: string;
  type: "Personal" | "Vehicle" | "Luggage" | "Pet";
  linkedTo: string;
  status: "Active" | "Paused" | "Lost Mode";
  scansCount: number;
  lastScannedAt: string;
  lastScanLocation: string;
  anonymousCallEnabled: boolean;
  whatsappRelayEnabled: boolean;
  emergencyNote: string;
  createdAt: string;
}

export interface QRScanLog {
  id: string;
  qrId: string;
  qrLabel: string;
  scannerLocation: string;
  timestamp: string;
  action: "Viewed Emergency Card" | "Initiated Masked Call" | "Sent Lost & Found Message";
  messagePreview?: string;
}

export interface Vehicle {
  id: string;
  name: string;
  type: "SUV" | "Sedan" | "Two-Wheeler" | "EV";
  plateNumber: string;
  color: string;
  qrTagCode: string;
  dashcamConnected: boolean;
  crashDetection: boolean;
  parkedLocation: string;
  status: "Parked" | "Moving" | "Alert";
  lastTripAt: string;
}

export interface SafetyDevice {
  id: string;
  name: string;
  category: "Smartphone" | "GPS Tracker" | "SOS Wearable" | "AI Dashcam";
  osOrFirmware: string;
  imeiOrSerial: string;
  ownerName: string;
  battery: number;
  signalStrength: "Excellent" | "Good" | "Weak";
  simProtection: "Locked" | "Tamper Alert" | "N/A";
  antiTheftLock: boolean;
  status: "Online" | "Standby" | "Offline";
  lastSync: string;
}

export interface PlatformNotification {
  id: string;
  title: string;
  message: string;
  category: "SOS" | "Geofence" | "Anti-Theft" | "QR Scan" | "System" | "Billing";
  channel: "Push" | "WhatsApp" | "SMS" | "IVR";
  timestamp: string;
  read: boolean;
}

export interface SubscriptionPlan {
  id: string;
  name: "Free" | "Guardian" | "Family Pro" | "Enterprise";
  monthlyPrice: number;
  annualPrice: number;
  maxMembers: number;
  maxQRTags: number;
  features: string[];
  highlighted?: boolean;
}

export interface PaymentTransaction {
  id: string;
  invoiceNo: string;
  userName: string;
  plan: string;
  amount: number;
  currency: string;
  gateway: "Stripe" | "Razorpay";
  status: "Paid" | "Pending" | "Refunded";
  date: string;
}

export interface AdminUserRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  plan: "Free" | "Guardian" | "Family Pro" | "Enterprise";
  status: "Active" | "Suspended" | "Pending";
  familyCount: number;
  devicesCount: number;
  qrCount: number;
  sosCount: number;
  joinedAt: string;
  lastActive: string;
}

export interface CatalogProduct {
  id: string;
  sku: string;
  name: string;
  category: "QR Tag" | "GPS Hardware" | "AI Dashcam" | "Wearable";
  price: number;
  stock: number;
  status: "In Stock" | "Low Stock" | "Out of Stock";
  salesCount: number;
}

export interface AdminStaff {
  id: string;
  name: string;
  email: string;
  role: "Super Admin" | "Incident Commander" | "Support Ops" | "Billing Auditor";
  twoFactorEnabled: boolean;
  status: "Active" | "Inactive";
  lastLogin: string;
}

export interface AuditLogEntry {
  id: string;
  actor: string;
  role: string;
  action: string;
  module: "Users" | "SOS" | "QR" | "Devices" | "Billing" | "Config" | "Auth";
  severity: "Info" | "Warning" | "Critical";
  ipAddress: string;
  timestamp: string;
  details: string;
}
