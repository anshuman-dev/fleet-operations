import type { Robot, Deployment, TimelineEvent, Document } from "./types";

export const robots: Robot[] = [
  {
    id: "cw-01",
    name: "Arcadia",
    model: "CW-Series X1",
    serial_number: "CWX1-2024-001",
    status: "active_demo",
    created_at: "2024-03-01T00:00:00Z",
  },
  {
    id: "cw-02",
    name: "Boreas",
    model: "CW-Series X1",
    serial_number: "CWX1-2024-002",
    status: "in_transit",
    created_at: "2024-03-01T00:00:00Z",
  },
  {
    id: "cw-03",
    name: "Callisto",
    model: "CW-Series X2",
    serial_number: "CWX2-2024-003",
    status: "maintenance",
    created_at: "2024-06-01T00:00:00Z",
  },
  {
    id: "cw-04",
    name: "Delphi",
    model: "CW-Series X2",
    serial_number: "CWX2-2024-004",
    status: "at_hq",
    created_at: "2024-06-01T00:00:00Z",
  },
  {
    id: "cw-05",
    name: "Echo",
    model: "CW-Series X2",
    serial_number: "CWX2-2025-005",
    status: "returned",
    created_at: "2025-01-15T00:00:00Z",
  },
  {
    id: "cw-06",
    name: "Fenix",
    model: "CW-Series X3",
    serial_number: "CWX3-2025-006",
    status: "active_demo",
    created_at: "2025-03-01T00:00:00Z",
  },
];

export const deployments: Deployment[] = [
  // ── ACTIVE ──────────────────────────────────────────────────────────────────
  {
    id: "dep-001",
    robot_id: "cw-01",
    client_name: "Wayve AI",
    location_name: "London, UK",
    lat: 51.5074,
    lng: -0.1278,
    country: "GB",
    status: "active",
    start_date: "2026-04-01",
    end_date: "2026-04-22",
    notes:
      "Full autonomy stack evaluation on Wayve's urban test routes. Cyberwave edge runtime v2.4 running perception + fleet telemetry. Client team of 6 engineers on-site. Phase 2 (motorway) begins Apr 15.",
  },
  {
    id: "dep-002",
    robot_id: "cw-02",
    client_name: "ABB Robotics",
    location_name: "Zurich, CH",
    lat: 47.3769,
    lng: 8.5417,
    country: "CH",
    status: "active",
    start_date: "2026-04-10",
    end_date: "2026-05-02",
    notes:
      "UR7e cobot integration demo on ABB's reconfigurable production line. Cyberwave Studio used for multi-vendor fleet orchestration. In transit via DB Schenker. ETA Zurich warehouse: Apr 15.",
  },
  {
    id: "dep-006",
    robot_id: "cw-06",
    client_name: "ENGIE Solar",
    location_name: "Marseille, FR",
    lat: 43.2965,
    lng: 5.3698,
    country: "FR",
    status: "active",
    start_date: "2026-04-05",
    end_date: "2026-04-28",
    notes:
      "Autonomous inspection of 340-hectare solar farm. Detecting panel degradation, soiling, and micro-cracks via thermal imaging. Digital twin updated nightly in Cyberwave Studio. Integration with ENGIE's SAP PM module via Cyberwave–SAP Embodied AI connector.",
  },

  // ── IN PROGRESS AT HQ ────────────────────────────────────────────────────────
  {
    id: "dep-003",
    robot_id: "cw-03",
    client_name: "Cyberwave HQ",
    location_name: "Milan, IT",
    lat: 45.4642,
    lng: 9.19,
    country: "IT",
    status: "active",
    start_date: "2026-04-08",
    end_date: null,
    notes:
      "Left actuator servo replacement + firmware upgrade to edge runtime v2.4.1. Scheduled for Leonardo Aerospace demo in May. Pre-ship test report required before next deployment.",
  },

  // ── PLANNED ─────────────────────────────────────────────────────────────────
  {
    id: "dep-004",
    robot_id: "cw-04",
    client_name: "ASML",
    location_name: "Amsterdam, NL",
    lat: 52.3676,
    lng: 4.9041,
    country: "NL",
    status: "planned",
    start_date: "2026-04-22",
    end_date: "2026-05-10",
    notes:
      "Semiconductor fab inspection demo inside ISO Class 5 cleanroom. Robot must meet ISO 14644-1 particulate standards. Cleanroom certification pending. ASML security clearance for facility access submitted Apr 10.",
  },
  {
    id: "dep-007",
    robot_id: "cw-03",
    client_name: "Leonardo S.p.A.",
    location_name: "Turin, IT",
    lat: 45.0703,
    lng: 7.6869,
    country: "IT",
    status: "planned",
    start_date: "2026-05-12",
    end_date: "2026-05-30",
    notes:
      "Aircraft fuselage inspection demo at Leonardo's Caselle facility. Robot navigates maintenance scaffolding autonomously, logging surface anomalies. Requires ENAC airside operations approval. Integration with Leonardo's MRO (Maintenance, Repair & Overhaul) system via Cyberwave API.",
  },

  // ── COMPLETED ────────────────────────────────────────────────────────────────
  {
    id: "dep-005",
    robot_id: "cw-05",
    client_name: "Terna S.p.A.",
    location_name: "Rome, IT",
    lat: 41.9028,
    lng: 12.4964,
    country: "IT",
    status: "completed",
    start_date: "2026-02-10",
    end_date: "2026-03-28",
    notes:
      "Autonomous inspection of 12 high-voltage substations across Lazio region. Detected 3 thermal anomalies flagged for preventive maintenance. Mission data exported to Terna's asset management system. Pilot deemed successful — follow-on contract under negotiation for national rollout across 80+ sites.",
  },
];

export const timelineEvents: TimelineEvent[] = [
  // ── Arcadia / dep-001 (Wayve AI, London) ─────────────────────────────────
  {
    id: "evt-001",
    deployment_id: "dep-001",
    robot_id: "cw-01",
    event_type: "shipped",
    label: "Shipped from Milan HQ",
    date: "2026-03-29T09:00:00Z",
    notes: "DHL Express, tracking #4912837465. Transit time: 2 days.",
    created_at: "2026-03-29T09:00:00Z",
  },
  {
    id: "evt-002",
    deployment_id: "dep-001",
    robot_id: "cw-01",
    event_type: "arrived",
    label: "Arrived at Wayve facility",
    date: "2026-04-01T14:00:00Z",
    notes: "All components intact. Setup complete. Edge runtime v2.4 deployed remotely.",
    created_at: "2026-04-01T14:00:00Z",
  },
  {
    id: "evt-003",
    deployment_id: "dep-001",
    robot_id: "cw-01",
    event_type: "demo_started",
    label: "Phase 1 demo started — urban navigation",
    date: "2026-04-02T10:00:00Z",
    notes: "Indoor + controlled-street navigation. Cyberwave Studio telemetry live for HQ review.",
    created_at: "2026-04-02T10:00:00Z",
  },
  {
    id: "evt-008",
    deployment_id: "dep-001",
    robot_id: "cw-01",
    event_type: "firmware_update",
    label: "Edge runtime updated to v2.4.1",
    date: "2026-04-09T08:00:00Z",
    notes: "Patch for LiDAR latency issue observed on Day 7. Deployed OTA via Cyberwave platform.",
    created_at: "2026-04-09T08:00:00Z",
  },
  {
    id: "evt-009",
    deployment_id: "dep-001",
    robot_id: "cw-01",
    event_type: "demo_started",
    label: "Phase 2 demo started — motorway simulation",
    date: "2026-04-15T10:00:00Z",
    notes: "Expanded test scope. Wayve CTO present.",
    created_at: "2026-04-09T08:00:00Z",
  },
  {
    id: "evt-010",
    deployment_id: "dep-001",
    robot_id: "cw-01",
    event_type: "returned",
    label: "Scheduled: Return to Milan HQ",
    date: "2026-04-22T09:00:00Z",
    notes: "DHL return shipment booked.",
    created_at: "2026-04-09T08:00:00Z",
  },

  // ── Boreas / dep-002 (ABB Robotics, Zurich) ───────────────────────────────
  {
    id: "evt-004",
    deployment_id: "dep-002",
    robot_id: "cw-02",
    event_type: "shipped",
    label: "Shipped from Milan HQ",
    date: "2026-04-10T08:00:00Z",
    notes: "DB Schenker freight. Bonded warehouse clearance for CH customs completed.",
    created_at: "2026-04-10T08:00:00Z",
  },
  {
    id: "evt-011",
    deployment_id: "dep-002",
    robot_id: "cw-02",
    event_type: "arrived",
    label: "Scheduled: Arrive at ABB Zurich",
    date: "2026-04-15T12:00:00Z",
    notes: "ABB receiving team notified. Setup day allocated Apr 16.",
    created_at: "2026-04-10T08:00:00Z",
  },
  {
    id: "evt-012",
    deployment_id: "dep-002",
    robot_id: "cw-02",
    event_type: "demo_started",
    label: "Scheduled: Multi-vendor orchestration demo",
    date: "2026-04-17T09:00:00Z",
    notes: "Cyberwave + UR7e cobot + ABB IRB 6700. Studio dashboard shown to ABB product team.",
    created_at: "2026-04-10T08:00:00Z",
  },

  // ── Callisto / dep-003 (HQ maintenance) ──────────────────────────────────
  {
    id: "evt-005",
    deployment_id: "dep-003",
    robot_id: "cw-03",
    event_type: "maintenance",
    label: "Maintenance started — actuator replacement",
    date: "2026-04-08T09:00:00Z",
    notes: "Left actuator servo failed after 2,200 operating hours. Spare part sourced from Maxon Motor.",
    created_at: "2026-04-08T09:00:00Z",
  },
  {
    id: "evt-013",
    deployment_id: "dep-003",
    robot_id: "cw-03",
    event_type: "firmware_update",
    label: "Firmware upgrade to edge runtime v2.4.1",
    date: "2026-04-12T10:00:00Z",
    notes: "OTA update staged for Leonardo deployment requirements.",
    created_at: "2026-04-08T09:00:00Z",
  },

  // ── Delphi / dep-004 (ASML Amsterdam) ────────────────────────────────────
  {
    id: "evt-006",
    deployment_id: "dep-004",
    robot_id: "cw-04",
    event_type: "shipped",
    label: "Scheduled: Ship to Amsterdam",
    date: "2026-04-19T08:00:00Z",
    notes: "Cleanroom packaging required — ESD-safe foam + nitrogen-purged case.",
    created_at: "2026-04-14T00:00:00Z",
  },
  {
    id: "evt-007",
    deployment_id: "dep-004",
    robot_id: "cw-04",
    event_type: "demo_started",
    label: "Scheduled: Demo at ASML ISO Class 5 fab",
    date: "2026-04-22T10:00:00Z",
    notes: "Cleanroom ISO 14644-1 certification required before entry. ASML escort mandatory.",
    created_at: "2026-04-14T00:00:00Z",
  },

  // ── Fenix / dep-006 (ENGIE Solar, Marseille) ──────────────────────────────
  {
    id: "evt-014",
    deployment_id: "dep-006",
    robot_id: "cw-06",
    event_type: "shipped",
    label: "Shipped from Milan HQ",
    date: "2026-04-03T08:00:00Z",
    notes: "Road freight via Geodis. Thermal camera + LiDAR array secured for transport.",
    created_at: "2026-04-03T08:00:00Z",
  },
  {
    id: "evt-015",
    deployment_id: "dep-006",
    robot_id: "cw-06",
    event_type: "arrived",
    label: "Arrived at ENGIE site",
    date: "2026-04-05T11:00:00Z",
    notes: "On-site setup complete. Digital twin of solar farm loaded in Cyberwave Studio.",
    created_at: "2026-04-05T11:00:00Z",
  },
  {
    id: "evt-016",
    deployment_id: "dep-006",
    robot_id: "cw-06",
    event_type: "demo_started",
    label: "Autonomous inspection mission started",
    date: "2026-04-06T07:00:00Z",
    notes: "6-hour daily missions. SAP PM integration active — anomalies logged as work orders automatically.",
    created_at: "2026-04-06T07:00:00Z",
  },

  // ── Echo / dep-005 (Terna, Rome) — COMPLETED ─────────────────────────────
  {
    id: "evt-017",
    deployment_id: "dep-005",
    robot_id: "cw-05",
    event_type: "shipped",
    label: "Shipped to Terna HQ, Rome",
    date: "2026-02-08T09:00:00Z",
    notes: "Insulation rated for HV substation environments. IP65 certification verified.",
    created_at: "2026-02-08T09:00:00Z",
  },
  {
    id: "evt-018",
    deployment_id: "dep-005",
    robot_id: "cw-05",
    event_type: "arrived",
    label: "Arrived at Terna operations base",
    date: "2026-02-10T13:00:00Z",
    notes: "ENAC/TERNA site safety induction completed for Cyberwave field technician.",
    created_at: "2026-02-10T13:00:00Z",
  },
  {
    id: "evt-019",
    deployment_id: "dep-005",
    robot_id: "cw-05",
    event_type: "demo_started",
    label: "Inspection missions started — Lazio substations",
    date: "2026-02-12T07:00:00Z",
    notes: "12 substations over 6 weeks. Thermal + visual inspection. All data streamed to Cyberwave Studio.",
    created_at: "2026-02-12T07:00:00Z",
  },
  {
    id: "evt-020",
    deployment_id: "dep-005",
    robot_id: "cw-05",
    event_type: "demo_completed",
    label: "All 12 substations inspected",
    date: "2026-03-25T17:00:00Z",
    notes: "3 thermal anomalies flagged. Final report delivered to Terna asset management team.",
    created_at: "2026-03-25T17:00:00Z",
  },
  {
    id: "evt-021",
    deployment_id: "dep-005",
    robot_id: "cw-05",
    event_type: "returned",
    label: "Returned to Milan HQ",
    date: "2026-03-28T15:00:00Z",
    notes: "Unit in good condition. Follow-on contract discussions underway for 80+ site rollout.",
    created_at: "2026-03-28T15:00:00Z",
  },
];

export const documents: Document[] = [
  // dep-001 Wayve (all complete)
  { id: "doc-001", deployment_id: "dep-001", doc_type: "customs", name: "EU Export Declaration — GB", url: "#" },
  { id: "doc-002", deployment_id: "dep-001", doc_type: "insurance", name: "Transit & On-site Insurance Policy", url: "#" },
  { id: "doc-003", deployment_id: "dep-001", doc_type: "shipping_label", name: "DHL Express AWB #4912837465", url: "#" },
  { id: "doc-004", deployment_id: "dep-001", doc_type: "test_report", name: "Pre-ship Test Report v2.4", url: "#" },
  { id: "doc-013", deployment_id: "dep-001", doc_type: "ce_marking", name: "CE Declaration of Conformity", url: "#" },

  // dep-002 ABB (in progress — shipping label missing)
  { id: "doc-005", deployment_id: "dep-002", doc_type: "customs", name: "CH Import Declaration (T1)", url: "#" },
  { id: "doc-006", deployment_id: "dep-002", doc_type: "insurance", name: "Transit & On-site Insurance Policy", url: "#" },
  { id: "doc-007", deployment_id: "dep-002", doc_type: "shipping_label", name: "DB Schenker CMR Waybill", url: null },
  { id: "doc-008", deployment_id: "dep-002", doc_type: "test_report", name: "Pre-ship Test Report v2.4", url: "#" },
  { id: "doc-014", deployment_id: "dep-002", doc_type: "ce_marking", name: "CE Declaration of Conformity", url: "#" },

  // dep-004 ASML (mostly pending — cleanroom cert missing)
  { id: "doc-009", deployment_id: "dep-004", doc_type: "customs", name: "NL Import Declaration", url: null },
  { id: "doc-010", deployment_id: "dep-004", doc_type: "insurance", name: "Transit & On-site Insurance Policy", url: null },
  { id: "doc-011", deployment_id: "dep-004", doc_type: "shipping_label", name: "Cleanroom Packaging Label", url: null },
  { id: "doc-012", deployment_id: "dep-004", doc_type: "test_report", name: "Pre-ship Test Report", url: null },
  { id: "doc-015", deployment_id: "dep-004", doc_type: "cleanroom_cert", name: "ISO 14644-1 Class 5 Certification", url: null },

  // dep-006 ENGIE (all complete)
  { id: "doc-016", deployment_id: "dep-006", doc_type: "customs", name: "FR Import Declaration", url: "#" },
  { id: "doc-017", deployment_id: "dep-006", doc_type: "insurance", name: "Transit & On-site Insurance Policy", url: "#" },
  { id: "doc-018", deployment_id: "dep-006", doc_type: "shipping_label", name: "Geodis Road Freight CMR", url: "#" },
  { id: "doc-019", deployment_id: "dep-006", doc_type: "test_report", name: "Pre-ship Test Report v2.4", url: "#" },
  { id: "doc-020", deployment_id: "dep-006", doc_type: "ce_marking", name: "CE Declaration of Conformity", url: "#" },

  // dep-005 Terna (all complete — archived)
  { id: "doc-021", deployment_id: "dep-005", doc_type: "customs", name: "IT Domestic Movement Declaration", url: "#" },
  { id: "doc-022", deployment_id: "dep-005", doc_type: "insurance", name: "HV Substation Liability Policy", url: "#" },
  { id: "doc-023", deployment_id: "dep-005", doc_type: "test_report", name: "IP65 Certification — HV Environments", url: "#" },
  { id: "doc-024", deployment_id: "dep-005", doc_type: "test_report", name: "Final Inspection Report — 12 Sites", url: "#" },
];

// ── Helpers ──────────────────────────────────────────────────────────────────

export function getEnrichedDeployments(): Deployment[] {
  return deployments.map((dep) => ({
    ...dep,
    robot: robots.find((r) => r.id === dep.robot_id),
    timeline_events: timelineEvents
      .filter((e) => e.deployment_id === dep.id)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
    documents: documents.filter((d) => d.deployment_id === dep.id),
  }));
}

export function getRobotWithDeployment(robotId: string) {
  const robot = robots.find((r) => r.id === robotId);
  const deployment = getEnrichedDeployments().find(
    (d) => d.robot_id === robotId && d.status !== "completed" && d.status !== "cancelled"
  );
  return { robot, deployment };
}
