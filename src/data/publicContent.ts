export interface FeaturePageData {
  slug: string;
  title: string;
  category: "Tracking & Mobility" | "Emergency & Response" | "Smart QR & Assets" | "Anti-Theft & AI";
  availability: "Available in Web Portal" | "Web Preview + Future Mobile App" | "Planned for Mobile App";
  heroImage: string;
  secondaryImage: string;
  showcaseImage: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  introTitle: string;
  introBody: string;
  introBullets: string[];
  storyHeadline: string;
  storyBody: string;
  capabilities: { title: string; desc: string }[];
  useCases: { title: string; desc: string }[];
  relatedSlugs: string[];
  portalHref: string;
}

// High-resolution local photographic assets in public/images/
export const PUBLIC_IMAGES = {
  heroFamily: "/images/hero-family.jpg",
  cityNight: "/images/city-night.jpg",
  familyHome: "/images/family-home.jpg",
  emergencySos: "/images/emergency-sos.jpg",
  qrScan: "/images/qr-scan.jpg",
  vehicleHighway: "/images/vehicle-highway.jpg",
  deviceSecurity: "/images/device-security.jpg",
  dashcamRoad: "/images/dashcam-road.jpg",
  commuterMetro: "/images/commuter-metro.jpg",
  teamOffice: "/images/team-office.jpg",
  highwaySpeed: "/images/highway-speed.jpg",
  videoCall: "/images/video-call.jpg",
};

export const featurePages: FeaturePageData[] = [
  {
    slug: "live-location-tracking",
    title: "Live Location Tracking",
    category: "Tracking & Mobility",
    availability: "Available in Web Portal",
    heroImage: PUBLIC_IMAGES.cityNight,
    secondaryImage: PUBLIC_IMAGES.familyHome,
    showcaseImage: PUBLIC_IMAGES.vehicleHighway,
    tagline: "Real-Time Circle Telemetry",
    heroTitle: "Precision Location Sharing, Built Around Trust.",
    heroSubtitle:
      "See where loved ones are in real time, monitor active commutes, and receive automatic Safe-Zone arrival alerts without intrusive check-ins.",
    introTitle: "Always know they made it safely.",
    introBody:
      "Whether it is a late-night airport ride, a daily school commute, or an elderly parent running errands, AegisPulse keeps your private family circle synchronized with low-latency coordinate updates.",
    introBullets: [
      "Interactive live family map with zoom & member focus",
      "Battery-aware adaptive GPS telemetry",
      "Instant Safe-Zone geofence entry & exit alerts",
    ],
    storyHeadline: "Your family’s safety, connected across every mile.",
    storyBody:
      "From school gates to highway corridors, AegisPulse turns raw coordinates into calm, actionable awareness—respecting privacy toggles at every step.",
    capabilities: [
      { title: "Real-Time Circle Map", desc: "View all opted-in family members on one unified vector map." },
      { title: "Smart Geofencing", desc: "Define Home, School, and Office zones with automated arrival alerts." },
      { title: "Route Visualization", desc: "Inspect active trip paths, direction vectors, and ETAs." },
      { title: "Speed & Battery Telemetry", desc: "Monitor device battery levels and commute speeds at a glance." },
      { title: "Privacy Pause Controls", desc: "Each member can pause or resume sharing with one tap." },
      { title: "Location History", desc: "Review recent stops and verified timestamps in the web portal." },
    ],
    useCases: [
      { title: "Daily School Commutes", desc: "Automatic confirmation when children arrive on campus." },
      { title: "Late-Night Rides", desc: "Share live route progress with Tier-1 family guardians." },
      { title: "Senior Care", desc: "Gentle awareness if an elderly parent steps outside familiar zones." },
    ],
    relatedSlugs: ["journey-tracking", "speed-monitoring", "family-safety"],
    portalHref: "/portal/tracking",
  },
  {
    slug: "family-safety",
    title: "Family Safety & Protection",
    category: "Tracking & Mobility",
    availability: "Available in Web Portal",
    heroImage: PUBLIC_IMAGES.heroFamily,
    secondaryImage: PUBLIC_IMAGES.familyHome,
    showcaseImage: PUBLIC_IMAGES.commuterMetro,
    tagline: "Unified Household Shield",
    heroTitle: "One Private Circle for Everyone You Love.",
    heroSubtitle:
      "Bring parents, children, and caregivers into a single encrypted safety hub with shared medical IDs, geofences, and instant emergency escalation.",
    introTitle: "Designed for multi-generational households.",
    introBody:
      "Safety needs change across generations. AegisPulse adapts seamlessly from school-going kids to working commuters and senior parents.",
    introBullets: [
      "Up to 8 protected family members on Family Pro",
      "Per-member battery, location, and SOS status indicators",
      "Shared emergency contacts and household medical profiles",
    ],
    storyHeadline: "Peace of mind without constant phone calls.",
    storyBody:
      "Replace 'Did you reach?' texts with quiet confidence. Automated status badges let everyone stay connected effortlessly.",
    capabilities: [
      { title: "Member Role Management", desc: "Assign Primary Guardians and protected family members." },
      { title: "Low-Battery Warnings", desc: "Alert guardians before a member's phone powers down." },
      { title: "Medical ID Cards", desc: "Store blood group, allergies, and physician details." },
      { title: "Circle-Wide SOS", desc: "Triggering SOS notifies the entire household immediately." },
      { title: "Shared Geofences", desc: "Create common safe zones for home, school, and clinics." },
      { title: "Activity Timeline", desc: "Unified chronological log of family safety events." },
    ],
    useCases: [
      { title: "Working Parents", desc: "Coordinate pickups and verify safe arrivals automatically." },
      { title: "Elderly Parents", desc: "Monitor battery health and familiar neighborhood zones." },
      { title: "College Students", desc: "Independent privacy controls with instant SOS backup." },
    ],
    relatedSlugs: ["live-location-tracking", "emergency-contacts", "emergency-sos"],
    portalHref: "/portal/family",
  },
  {
    slug: "emergency-sos",
    title: "Emergency SOS Alerts",
    category: "Emergency & Response",
    availability: "Web Preview + Future Mobile App",
    heroImage: PUBLIC_IMAGES.emergencySos,
    secondaryImage: PUBLIC_IMAGES.cityNight,
    showcaseImage: PUBLIC_IMAGES.commuterMetro,
    tagline: "Rapid Multi-Channel Escalation",
    heroTitle: "When Seconds Matter, Help Moves Immediately.",
    heroSubtitle:
      "One-tap SOS or automatic crash triggers lock your coordinates, capture an encrypted audio/video buffer, and escalate across WhatsApp, SMS, and IVR.",
    introTitle: "Built to work even when you can’t speak.",
    introBody:
      "In high-stress situations, dialing multiple numbers is impossible. AegisPulse automates the entire emergency broadcast in under two seconds.",
    introBullets: [
      "Instant coordinate lock & live location broadcast",
      "15-second encrypted audio & front-camera buffer (Mobile App)",
      "Simultaneous WhatsApp, SMS, and automated IVR voice calls",
    ],
    storyHeadline: "Every tier notified. Every second accounted for.",
    storyBody:
      "From manual triggers in the web simulator to hardware power-button shortcuts in the upcoming mobile app, escalation never misses a beat.",
    capabilities: [
      { title: "One-Tap SOS Trigger", desc: "Prominent emergency button with false-alarm cancellation." },
      { title: "Tiered Escalation", desc: "Notifies Tier-1 contacts immediately, then Tier-2 & Tier-3." },
      { title: "Evidence Buffer", desc: "Captures ambient audio/video context during active SOS." },
      { title: "Crash Detection Hook", desc: "High-G impact triggers automated countdown & SOS." },
      { title: "Ops Queue Visibility", desc: "Admin Incident Commanders can triage & dispatch." },
      { title: "Incident Audit Trail", desc: "Complete timestamped timeline from trigger to resolution." },
    ],
    useCases: [
      { title: "Roadside Emergencies", desc: "Share exact highway coordinates with family and responders." },
      { title: "Late-Night Transit", desc: "Silent trigger alerts guardians with live movement updates." },
      { title: "Medical Incidents", desc: "Surface blood group and medical notes alongside SOS alerts." },
    ],
    relatedSlugs: ["emergency-contacts", "video-calling", "smart-notifications"],
    portalHref: "/portal/sos",
  },
  {
    slug: "qr-safety",
    title: "QR-Based Safety System",
    category: "Smart QR & Assets",
    availability: "Available in Web Portal",
    heroImage: PUBLIC_IMAGES.qrScan,
    secondaryImage: PUBLIC_IMAGES.vehicleHighway,
    showcaseImage: PUBLIC_IMAGES.familyHome,
    tagline: "Privacy-First Smart Tags",
    heroTitle: "Smart QR Tags That Protect Your Identity.",
    heroSubtitle:
      "Generate downloadable QR codes for vehicles, luggage, pets, and personal medical IDs—enabling masked calling and anonymous WhatsApp relays.",
    introTitle: "Let good Samaritans reach you—never your number.",
    introBody:
      "Leaving your phone number on a car dashboard invites spam and harassment. AegisPulse QR tags keep your personal number 100% hidden behind an anonymized relay.",
    introBullets: [
      "Frontend QR generator with instant PNG download",
      "Masked voice calling & anonymous WhatsApp messaging",
      "Instant Lost Mode toggle & scan location history",
    ],
    storyHeadline: "One scan. Zero personal data exposed.",
    storyBody:
      "Whether someone spots your car lights left on or finds a lost school backpack, they can alert you in seconds through a secure browser scan.",
    capabilities: [
      { title: "Vehicle & Personal QRs", desc: "Dedicated templates for cars, bikes, IDs, and luggage." },
      { title: "Masked Call Bridge", desc: "Connects scanner and owner without revealing numbers." },
      { title: "Lost & Found Chat", desc: "Anonymous message relay with location context." },
      { title: "Instant Pause / Activate", desc: "Disable any tag remotely with a single click." },
      { title: "Scan Telemetry Logs", desc: "Track when and where each QR tag was scanned." },
      { title: "High-Res PNG Export", desc: "Download print-ready QR decals right from the portal." },
    ],
    useCases: [
      { title: "Wrong Parking / Lights On", desc: "Neighbors alert you instantly without knowing your number." },
      { title: "Accident First-Aid", desc: "First responders scan your Personal QR for blood group & Tier-1 contacts." },
      { title: "Lost Luggage & Backpacks", desc: "Finders message guardians directly via masked relay." },
    ],
    relatedSlugs: ["vehicle-safety", "emergency-contacts", "smart-notifications"],
    portalHref: "/portal/qr",
  },
  {
    slug: "vehicle-safety",
    title: "Vehicle Safety",
    category: "Smart QR & Assets",
    availability: "Available in Web Portal",
    heroImage: PUBLIC_IMAGES.vehicleHighway,
    secondaryImage: PUBLIC_IMAGES.qrScan,
    showcaseImage: PUBLIC_IMAGES.dashcamRoad,
    tagline: "Connected Garage Protection",
    heroTitle: "Complete Visibility for Every Vehicle You Own.",
    heroSubtitle:
      "Link cars, EVs, and two-wheelers to smart QR decals, crash detection sensors, and AI Dashcam streams from one unified garage dashboard.",
    introTitle: "Smarter protection on the road and while parked.",
    introBody:
      "Your vehicle is protected whether it is cruising on the highway or parked in a basement lot—combining QR communication with active crash telemetry.",
    introBullets: [
      "Support for SUVs, Sedans, EVs, and Two-Wheelers",
      "Linked Weatherproof Vehicle QR tags",
      "One-click Crash Detection & AI Dashcam toggles",
    ],
    storyHeadline: "Every trip monitored. Every parked car reachable.",
    storyBody:
      "Pair physical windshield QR decals with digital telemetry so your family always knows your vehicle's status.",
    capabilities: [
      { title: "Multi-Vehicle Garage", desc: "Manage family cars, EV scooters, and commuter bikes." },
      { title: "Linked QR Windshield Tags", desc: "Each vehicle carries a unique masked-contact QR code." },
      { title: "Crash Detection Status", desc: "Arm high-G impact monitoring per vehicle." },
      { title: "AI Dashcam Pairing", desc: "Verify live dashcam connectivity and cloud sync." },
      { title: "Parked Location Log", desc: "Always know where each vehicle was last parked." },
      { title: "Trip Safety Scoring", desc: "Review driving scores across vehicle journeys." },
    ],
    useCases: [
      { title: "Family Car Sharing", desc: "Know who is driving and verify safe arrival." },
      { title: "EV Two-Wheelers", desc: "Specialized high-sensitivity crash detection for riders." },
      { title: "Public Parking Lots", desc: "Receive masked alerts if your vehicle needs to be moved." },
    ],
    relatedSlugs: ["qr-safety", "ai-dashcam", "speed-monitoring"],
    portalHref: "/portal/vehicles",
  },
  {
    slug: "anti-theft",
    title: "Anti-Theft Protection",
    category: "Anti-Theft & AI",
    availability: "Web Preview + Future Mobile App",
    heroImage: PUBLIC_IMAGES.deviceSecurity,
    secondaryImage: PUBLIC_IMAGES.cityNight,
    showcaseImage: PUBLIC_IMAGES.commuterMetro,
    tagline: "Hardware-Level Device Defense",
    heroTitle: "Stop Device Theft Before Data Is Compromised.",
    heroSubtitle:
      "Detect unauthorized SIM removal, capture silent front-camera intruder photos, and remotely lock devices from your family command portal.",
    introTitle: "Active defense when a phone goes missing.",
    introBody:
      "The first thing a thief does is eject the SIM card or power down. AegisPulse is engineered to detect tampering immediately and preserve recovery telemetry.",
    introBullets: [
      "SIM-removal tamper detection & instant guardian alert",
      "Silent intruder selfie capture on failed unlock attempts (Mobile App)",
      "Remote Anti-Theft Lock toggle from Customer & Admin portals",
    ],
    storyHeadline: "Even if the SIM is pulled, your shield stays active.",
    storyBody:
      "Manage anti-theft policies across smartphones, GPS keychains, and dashcams right from the Devices console.",
    capabilities: [
      { title: "SIM Guard Monitoring", desc: "Instant alert if a SIM tray is ejected without authorization." },
      { title: "Intruder Capture", desc: "Silent front-camera snapshot on repeated PIN failures." },
      { title: "Remote Device Lock", desc: "Lock lost devices immediately from the web portal." },
      { title: "Suspicious Activity Flags", desc: "Detect abnormal airplane-mode or GPS disable attempts." },
      { title: "IMEI & Serial Vault", desc: "Keep device identifiers ready for police reports." },
      { title: "Fleet Device Audit", desc: "Admins can monitor device health and lock compliance." },
    ],
    useCases: [
      { title: "Stolen Smartphones", desc: "Capture intruder evidence and lock sensitive apps." },
      { title: "Crowded Transit", desc: "Immediate SIM-tamper alerts if a phone is pickpocketed." },
      { title: "Shared Family Tablets", desc: "Track battery and online sync status centrally." },
    ],
    relatedSlugs: ["smart-notifications", "live-location-tracking", "emergency-sos"],
    portalHref: "/portal/devices",
  },
  {
    slug: "ai-dashcam",
    title: "AI Dashcam",
    category: "Anti-Theft & AI",
    availability: "Planned for Mobile App",
    heroImage: PUBLIC_IMAGES.dashcamRoad,
    secondaryImage: PUBLIC_IMAGES.vehicleHighway,
    showcaseImage: PUBLIC_IMAGES.highwaySpeed,
    tagline: "Intelligent Road Vision",
    heroTitle: "Turn Every Drive Into Protected, AI-Verified Evidence.",
    heroSubtitle:
      "Automated hazard detection, hard-braking event clips, and instant cloud backup during impact events—synced directly to your AegisPulse vault.",
    introTitle: "Context-aware road intelligence.",
    introBody:
      "Traditional dashcams overwrite footage or sit on SD cards. AI Dashcam pairs road-facing vision with crash telemetry so critical clips are preserved automatically.",
    introBullets: [
      "Automated collision & hard-braking clip tagging",
      "Encrypted cloud backup for critical road events (Mobile App)",
      "Seamless integration with Vehicle & SOS modules",
    ],
    storyHeadline: "See what happened. Prove what happened.",
    storyBody:
      "Preview AI Dashcam connectivity today in the Vehicle & Device portals, with full mobile edge-AI streaming arriving in Phase 2.",
    capabilities: [
      { title: "Impact Event Clipping", desc: "Automatically locks 30s pre- and post-event video." },
      { title: "Hard-Braking Detection", desc: "Flags sudden deceleration events on journey timelines." },
      { title: "Cloud Evidence Vault", desc: "Protects footage even if hardware is damaged." },
      { title: "Night Clarity Mode", desc: "Optimized low-light license plate & lane visibility." },
      { title: "SOS Video Sync", desc: "Attaches road context directly to active SOS incidents." },
      { title: "Fleet Dashcam Health", desc: "Monitor camera firmware and sync status from Admin Ops." },
    ],
    useCases: [
      { title: "Insurance & Hit-and-Run", desc: "Tamper-proof timestamped clips ready for claims." },
      { title: "Teen Driver Coaching", desc: "Review flagged braking events constructively." },
      { title: "Commercial Fleets", desc: "Centralized incident review for Operations teams." },
    ],
    relatedSlugs: ["vehicle-safety", "speed-monitoring", "emergency-sos"],
    portalHref: "/portal/vehicles",
  },
  {
    slug: "journey-tracking",
    title: "Journey Tracking",
    category: "Tracking & Mobility",
    availability: "Available in Web Portal",
    heroImage: PUBLIC_IMAGES.vehicleHighway,
    secondaryImage: PUBLIC_IMAGES.cityNight,
    showcaseImage: PUBLIC_IMAGES.dashcamRoad,
    tagline: "Trip Logs & Route Replay",
    heroTitle: "Every Trip Recorded With Clarity and Safety Scores.",
    heroSubtitle:
      "Review origin-to-destination routes, trip durations, average speeds, and driving safety scores across your entire family circle.",
    introTitle: "Understand travel patterns at a glance.",
    introBody:
      "Journey Tracking transforms daily commutes into structured, searchable trip cards—making it easy to verify past routes and spot driving anomalies.",
    introBullets: [
      "Filterable trip history by member or status",
      "Detailed origin, destination, distance, and duration metrics",
      "Automated anomaly flags for hard-braking or overspeeding",
    ],
    storyHeadline: "From daily school runs to cross-city drives.",
    storyBody:
      "Inspect any completed or active journey in the Customer Portal or monitor platform-wide trips from the Admin Console.",
    capabilities: [
      { title: "Trip Inspector Modal", desc: "Click any journey for distance, max speed, and notes." },
      { title: "Safety Score Calculation", desc: "0–100 score per trip based on speed smoothness." },
      { title: "Multi-Mode Tagging", desc: "Supports Driving, Commute, Walking, and Transit." },
      { title: "Anomaly Highlighting", desc: "Flags unusual stops or hard-braking events." },
      { title: "Search & Filter", desc: "Quickly locate trips by member or route name." },
      { title: "Admin Fleet Audit", desc: "Operations teams can review flagged trips centrally." },
    ],
    useCases: [
      { title: "Airport Pickups", desc: "Track exact progress from terminal to home." },
      { title: "Commute Benchmarking", desc: "Compare travel times and driving consistency." },
      { title: "Incident Verification", desc: "Confirm exact timestamps and routes after an alert." },
    ],
    relatedSlugs: ["live-location-tracking", "speed-monitoring", "vehicle-safety"],
    portalHref: "/portal/journeys",
  },
  {
    slug: "speed-monitoring",
    title: "Speed Monitoring",
    category: "Tracking & Mobility",
    availability: "Available in Web Portal",
    heroImage: PUBLIC_IMAGES.highwaySpeed,
    secondaryImage: PUBLIC_IMAGES.dashcamRoad,
    showcaseImage: PUBLIC_IMAGES.cityNight,
    tagline: "Real-Time Velocity & Safety Scoring",
    heroTitle: "Encourage Safer Driving With Real-Time Speed Insights.",
    heroSubtitle:
      "Track live commute speeds, peak velocity per trip, and driving safety scores to protect new drivers and loved ones on highways.",
    introTitle: "Proactive road safety, not after-the-fact regrets.",
    introBody:
      "High speeds reduce reaction time. AegisPulse surfaces live speed indicators on the tracking map and logs peak speeds on every completed journey.",
    introBullets: [
      "Live km/h indicator on the interactive family map",
      "Average vs. maximum speed breakdown per journey",
      "Safety score impact for smooth vs. aggressive driving",
    ],
    storyHeadline: "Clear telemetry that builds safer habits.",
    storyBody:
      "Parents and fleet managers get transparent velocity insights without distracting the driver behind the wheel.",
    capabilities: [
      { title: "Live Speedometer Pill", desc: "Real-time km/h telemetry on active tracking pins." },
      { title: "Peak Speed Logging", desc: "Records max speed reached on every journey." },
      { title: "Anomaly Thresholds", desc: "Highlights trips with sudden braking or spikes." },
      { title: "Weekly Safety Trends", desc: "Visual Recharts trends on the Customer Dashboard." },
      { title: "Multi-Vehicle Support", desc: "Works across cars, EVs, and two-wheelers." },
      { title: "Ops Monitoring", desc: "Admin Console tracks platform-wide speed anomalies." },
    ],
    useCases: [
      { title: "Teen & New Drivers", desc: "Build confidence with constructive trip score reviews." },
      { title: "Intercity Highway Trips", desc: "Monitor safe cruising speeds on long drives." },
      { title: "Chauffeur / Cab Rides", desc: "Verify safe driving speeds during family commutes." },
    ],
    relatedSlugs: ["journey-tracking", "live-location-tracking", "ai-dashcam"],
    portalHref: "/portal/tracking",
  },
  {
    slug: "emergency-contacts",
    title: "Emergency Contact Management",
    category: "Emergency & Response",
    availability: "Available in Web Portal",
    heroImage: PUBLIC_IMAGES.familyHome,
    secondaryImage: PUBLIC_IMAGES.emergencySos,
    showcaseImage: PUBLIC_IMAGES.heroFamily,
    tagline: "Tiered Escalation Network",
    heroTitle: "The Right People Notified, in the Exact Right Order.",
    heroSubtitle:
      "Organize family, neighbors, physicians, and security desks into Priority Tiers 1, 2, and 3 with custom WhatsApp, SMS, and IVR preferences.",
    introTitle: "Structured escalation when every second counts.",
    introBody:
      "Not every contact needs the same alert channel. Configure Tier-1 family members for instant IVR calls while keeping physicians or building security on Tier-2/3.",
    introBullets: [
      "Priority Tier 1, 2, and 3 escalation hierarchy",
      "Per-contact WhatsApp, SMS, and IVR channel toggles",
      "One-click simulated test alert verification",
    ],
    storyHeadline: "Verified contacts ready before an emergency ever happens.",
    storyBody:
      "Manage and verify your entire response network from the Customer Portal in seconds.",
    capabilities: [
      { title: "Priority Tiering", desc: "Define immediate responders vs. secondary escalation." },
      { title: "Channel Granularity", desc: "Toggle WhatsApp, SMS, and IVR per contact." },
      { title: "Verification Status", desc: "Track which contacts have confirmed opt-in." },
      { title: "Instant Test Pings", desc: "Simulate alert delivery directly from the UI." },
      { title: "QR Card Integration", desc: "Surface Tier-1 contacts on Personal Medical QRs." },
      { title: "Unlimited Edits", desc: "Add, update, or remove contacts anytime." },
    ],
    useCases: [
      { title: "Residential Security", desc: "Include your apartment security desk as Tier 3." },
      { title: "Medical Specialists", desc: "Keep your family physician ready for health alerts." },
      { title: "Travel Companions", desc: "Temporarily add local contacts during trips." },
    ],
    relatedSlugs: ["emergency-sos", "family-safety", "smart-notifications"],
    portalHref: "/portal/contacts",
  },
  {
    slug: "dummy-call",
    title: "Dummy Call",
    category: "Anti-Theft & AI",
    availability: "Web Preview + Future Mobile App",
    heroImage: PUBLIC_IMAGES.commuterMetro,
    secondaryImage: PUBLIC_IMAGES.deviceSecurity,
    showcaseImage: PUBLIC_IMAGES.emergencySos,
    tagline: "Discreet Exit Assistant",
    heroTitle: "A Realistic Incoming Call Whenever You Need an Exit.",
    heroSubtitle:
      "Schedule or trigger a realistic simulated phone call from 'Mom' or 'Office' in 5, 15, or 60 seconds—giving you a calm, natural excuse to leave uncomfortable situations.",
    introTitle: "Subtle protection without escalating tension.",
    introBody:
      "Sometimes you don't want to trigger a full siren or SOS—you just need a natural reason to step away from an awkward ride, meeting, or street encounter.",
    introBullets: [
      "Customizable caller name & ringtone delay (Mobile App)",
      "One-tap test trigger available in the Web Devices Portal",
      "Pairs seamlessly with silent location sharing",
    ],
    storyHeadline: "Look busy. Step away safely.",
    storyBody:
      "Trigger a discreet Dummy Call directly from the Devices & Anti-Theft console or schedule your preferred delay in Settings.",
    capabilities: [
      { title: "Instant or Delayed Trigger", desc: "Choose 5s, 15s, or 1-minute countdown timers." },
      { title: "Realistic Caller Screen", desc: "Mimics native OS incoming call UI (Mobile App)." },
      { title: "Pre-Recorded Voice", desc: "Optional realistic voice prompt on answer (Mobile App)." },
      { title: "Zero Alert Footprint", desc: "Does not notify emergency contacts unless escalated." },
      { title: "Flash Alert Companion", desc: "Switch to high-visibility strobe if needed." },
      { title: "Settings Presets", desc: "Configure default delay in Portal Settings." },
    ],
    useCases: [
      { title: "Late-Night Cab Rides", desc: "Signal that someone is waiting for you at the door." },
      { title: "Walking Alone", desc: "Project active conversation when passing quiet streets." },
      { title: "Uncomfortable Meetings", desc: "Create an immediate, polite exit cue." },
    ],
    relatedSlugs: ["emergency-sos", "anti-theft", "video-calling"],
    portalHref: "/portal/devices",
  },
  {
    slug: "video-calling",
    title: "Emergency Video Calling",
    category: "Emergency & Response",
    availability: "Planned for Mobile App",
    heroImage: PUBLIC_IMAGES.videoCall,
    secondaryImage: PUBLIC_IMAGES.emergencySos,
    showcaseImage: PUBLIC_IMAGES.familyHome,
    tagline: "Visual Situational Awareness",
    heroTitle: "See What They See During Critical Moments.",
    heroSubtitle:
      "Low-latency emergency video bridges let Tier-1 family guardians and command operators assess surroundings visually when an SOS is active.",
    introTitle: "Visual context changes how responders act.",
    introBody:
      "Voice alone can be ambiguous in an emergency. Live encrypted video gives guardians immediate clarity on whether to call an ambulance, police, or roadside help.",
    introBullets: [
      "Auto-adaptive low-bandwidth video streaming (Mobile App)",
      "Front & rear camera switching for full awareness",
      "Encrypted cloud recording saved to incident timeline",
    ],
    storyHeadline: "Immediate visual presence, miles away.",
    storyBody:
      "Planned for Phase 2 mobile applications, tightly integrated with the SOS Emergency & Admin Dispatch architecture already modeled in Phase 1.",
    capabilities: [
      { title: "Auto-Connect on SOS", desc: "Optional silent or two-way video bridge for Tier-1." },
      { title: "Dual-Camera Context", desc: "Capture both user face and surrounding environment." },
      { title: "Low-Bandwidth Fallback", desc: "Prioritizes audio & GPS frames on weak 3G/4G." },
      { title: "Encrypted Vault Storage", desc: "Clips are preserved against device tampering." },
      { title: "Admin Dispatch View", desc: "Ops commanders can verify live incident severity." },
      { title: "Privacy-First Permissions", desc: "Only activates during explicit SOS or user consent." },
    ],
    useCases: [
      { title: "Solo Travel Check-Ins", desc: "Visual reassurance when arriving in unfamiliar areas." },
      { title: "Roadside Breakdowns", desc: "Show family or support teams your exact surroundings." },
      { title: "Senior Health Alerts", desc: "Quickly assess if a fall or medical event occurred." },
    ],
    relatedSlugs: ["emergency-sos", "ai-dashcam", "smart-notifications"],
    portalHref: "/portal/sos",
  },
  {
    slug: "smart-notifications",
    title: "Smart Notifications",
    category: "Emergency & Response",
    availability: "Available in Web Portal",
    heroImage: PUBLIC_IMAGES.commuterMetro,
    secondaryImage: PUBLIC_IMAGES.cityNight,
    showcaseImage: PUBLIC_IMAGES.deviceSecurity,
    tagline: "Omnichannel Alert Engine",
    heroTitle: "Critical Alerts Delivered Where You Actually Look.",
    heroSubtitle:
      "Intelligently route SOS, geofence, QR scan, and anti-theft notifications across Push, WhatsApp, SMS, and IVR voice calls.",
    introTitle: "Never miss a critical safety signal.",
    introBody:
      "A silent push notification isn't enough during an SOS. AegisPulse categorizes alerts by urgency and routes them through redundant communication channels.",
    introBullets: [
      "Categorized inbox: SOS, Geofence, QR Scan, Anti-Theft",
      "Multi-channel routing via Push, WhatsApp, SMS & IVR",
      "Admin broadcast & template management console",
    ],
    storyHeadline: "Right channel. Right urgency. Zero noise.",
    storyBody:
      "Test simulated incoming alerts in the Customer Notifications inbox or dispatch broadcasts from the Admin Notification Center.",
    capabilities: [
      { title: "Priority Routing", desc: "Routine geofences via Push; SOS via WhatsApp + IVR." },
      { title: "Category Filtering", desc: "Filter inbox by SOS, Geofence, QR, or Anti-Theft." },
      { title: "WhatsApp Relay", desc: "Instant rich-text alerts with coordinate links." },
      { title: "Automated IVR Calls", desc: "Voice-call escalation for unacknowledged SOS alerts." },
      { title: "Read/Unread Sync", desc: "Clean triage controls across web & mobile." },
      { title: "Admin Broadcasts", desc: "Send platform-wide safety advisories from Ops." },
    ],
    useCases: [
      { title: "QR Finder Messages", desc: "Instant WhatsApp alert when someone scans your car QR." },
      { title: "Low-Battery Alerts", desc: "Heads-up before a family member's phone dies." },
      { title: "Anti-Theft Warnings", desc: "Immediate multi-channel alert on SIM ejection." },
    ],
    relatedSlugs: ["emergency-sos", "qr-safety", "emergency-contacts"],
    portalHref: "/portal/notifications",
  },
];
