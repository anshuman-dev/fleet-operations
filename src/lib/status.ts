import type { RobotStatus, DeploymentStatus, EventType } from "./types";

/* ── Status configs ─────────────────────────────────────────────────────── */

export const robotStatusConfig: Record<
  RobotStatus,
  { label: string; bg: string; text: string; dot: string }
> = {
  active_demo: {
    label: "Active demo",
    bg: "#dcfce7",
    text: "#166534",
    dot: "#16a34a",
  },
  in_transit: {
    label: "In transit",
    bg: "#fef9c3",
    text: "#854d0e",
    dot: "#ca8a04",
  },
  at_hq: {
    label: "At HQ",
    bg: "#dbeafe",
    text: "#1e40af",
    dot: "#2563eb",
  },
  maintenance: {
    label: "Maintenance",
    bg: "#ffedd5",
    text: "#9a3412",
    dot: "#ea580c",
  },
  returned: {
    label: "Returned",
    bg: "#f3f4f6",
    text: "#6b7280",
    dot: "#9ca3af",
  },
};

export const deploymentStatusConfig: Record<
  DeploymentStatus,
  { label: string; bg: string; text: string }
> = {
  active:    { label: "Active",    bg: "#dcfce7", text: "#166534" },
  planned:   { label: "Planned",   bg: "#dbeafe", text: "#1e40af" },
  completed: { label: "Completed", bg: "#f3f4f6", text: "#6b7280" },
  cancelled: { label: "Cancelled", bg: "#fee2e2", text: "#991b1b" },
};

export const eventConfig: Record<EventType, { label: string; icon: string }> = {
  shipped:         { label: "Shipped",          icon: "↑" },
  arrived:         { label: "Arrived",           icon: "●" },
  demo_started:    { label: "Demo started",      icon: "▶" },
  demo_completed:  { label: "Demo completed",    icon: "✓" },
  maintenance:     { label: "Maintenance",       icon: "⚙" },
  firmware_update: { label: "Firmware update",   icon: "↻" },
  returned:        { label: "Returned to HQ",    icon: "↩" },
};

/* ── Map pin colors ─────────────────────────────────────────────────────── */
export const mapPinColor: Record<RobotStatus, string> = {
  active_demo: "#16a34a",
  in_transit:  "#ca8a04",
  at_hq:       "#2563eb",
  maintenance: "#ea580c",
  returned:    "#9ca3af",
};

/* ── Robot accent colors (for initials/avatars) ─────────────────────────── */
export const robotAccentColor: Record<string, { bg: string; text: string }> = {
  "cw-01": { bg: "#e0f2fe", text: "#0369a1" },
  "cw-02": { bg: "#f0fdf4", text: "#15803d" },
  "cw-03": { bg: "#fef3c7", text: "#b45309" },
  "cw-04": { bg: "#ede9fe", text: "#7c3aed" },
  "cw-05": { bg: "#fce7f3", text: "#be185d" },
  "cw-06": { bg: "#ecfdf5", text: "#059669" },
};
