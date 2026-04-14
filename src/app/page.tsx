"use client";

import { useState } from "react";
import { getEnrichedDeployments, robots } from "@/lib/seed-data";
import { FleetMap } from "@/components/fleet-map";
import { RobotStatusBadge } from "@/components/status-badge";
import { robotAccentColor } from "@/lib/status";
import { format, differenceInDays, isFuture } from "date-fns";
import type { Deployment } from "@/lib/types";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const deployments = getEnrichedDeployments();

const stats = [
  { label: "Active demos",  key: "active_demo"  as const, color: "#16a34a", bg: "#dcfce7" },
  { label: "In transit",    key: "in_transit"   as const, color: "#ca8a04", bg: "#fef9c3" },
  { label: "Maintenance",   key: "maintenance"  as const, color: "#ea580c", bg: "#ffedd5" },
  { label: "At HQ",         key: "at_hq"        as const, color: "#2563eb", bg: "#dbeafe" },
];

export default function DashboardPage() {
  const [selected, setSelected] = useState<Deployment | null>(null);

  const upcoming = deployments
    .flatMap((d) => (d.timeline_events ?? []).map((e) => ({ ...e, dep: d })))
    .filter((e) => isFuture(new Date(e.date)))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 8);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>

      {/* ── Header ── */}
      <div style={{ padding: "28px 32px 22px", borderBottom: "1px solid #e2e2de" }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 20 }}>
          <div>
            <p style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.07em", color: "#888", textTransform: "uppercase", marginBottom: 4 }}>
              {format(new Date(), "EEE, MMM d yyyy")}
            </p>
            <h1 style={{ fontSize: 26, fontWeight: 600, letterSpacing: "-0.04em", color: "#111", lineHeight: 1 }}>
              Operations
            </h1>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#888" }}>
            <span className="pulse-live" style={{ width: 6, height: 6, borderRadius: "50%", background: "#16a34a", display: "inline-block" }} />
            Live
          </div>
        </div>

        {/* Stat cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
          {stats.map(({ label, key, color, bg }) => {
            const count = robots.filter((r) => r.status === key).length;
            return (
              <div
                key={key}
                style={{ background: "#fff", border: "1px solid #e2e2de", padding: "14px 16px" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: color, flexShrink: 0 }} />
                  <span style={{ fontSize: 11, color: "#888", fontWeight: 500 }}>{label}</span>
                </div>
                <p style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.04em", color, lineHeight: 1 }}>
                  {count}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Map + right panel ── */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>

        {/* Map */}
        <div style={{ flex: 1, padding: 20 }}>
          <FleetMap deployments={deployments} onSelect={setSelected} />
        </div>

        {/* Right panel */}
        <div
          style={{
            width: 256,
            flexShrink: 0,
            borderLeft: "1px solid #e2e2de",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {/* Selected unit */}
          <div style={{ padding: "16px 18px", borderBottom: "1px solid #e2e2de" }}>
            <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.07em", color: "#aaa", textTransform: "uppercase", marginBottom: 10 }}>
              Selected
            </p>
            {selected ? (
              <>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <div
                    style={{
                      width: 32, height: 32, flexShrink: 0,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 14, fontWeight: 700, letterSpacing: "-0.03em",
                      background: robotAccentColor[selected.robot?.id ?? ""]?.bg ?? "#f3f4f6",
                      color: robotAccentColor[selected.robot?.id ?? ""]?.text ?? "#374151",
                    }}
                  >
                    {selected.robot?.name[0]}
                  </div>
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 600, letterSpacing: "-0.03em", color: "#111" }}>
                      {selected.robot?.name}
                    </p>
                    <p style={{ fontSize: 11, color: "#888" }}>{selected.client_name}</p>
                  </div>
                  <button
                    onClick={() => setSelected(null)}
                    style={{ marginLeft: "auto", fontSize: 11, color: "#aaa", background: "none", border: "none", cursor: "pointer", padding: 0 }}
                  >
                    ✕
                  </button>
                </div>
                {selected.robot && <RobotStatusBadge status={selected.robot.status} />}
                <p style={{ fontSize: 11, color: "#888", marginTop: 8 }}>{selected.location_name}</p>
                {selected.notes && (
                  <p style={{ fontSize: 11, color: "#888", marginTop: 8, lineHeight: 1.6, borderLeft: "2px solid #e2e2de", paddingLeft: 8 }}>
                    {selected.notes.slice(0, 90)}{selected.notes.length > 90 ? "…" : ""}
                  </p>
                )}
                <Link
                  href={`/deployments/${selected.id}`}
                  style={{
                    marginTop: 10,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    fontSize: 11,
                    fontWeight: 600,
                    color: "#111",
                    textDecoration: "none",
                    letterSpacing: "-0.01em",
                  }}
                >
                  View deployment <ArrowUpRight style={{ width: 12, height: 12 }} />
                </Link>
              </>
            ) : (
              <p style={{ fontSize: 12, color: "#bbb" }}>Click a pin on the map</p>
            )}
          </div>

          {/* Upcoming */}
          <div style={{ flex: 1, overflowY: "auto" }}>
            <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.07em", color: "#aaa", textTransform: "uppercase", padding: "14px 18px 8px" }}>
              Upcoming
            </p>
            {upcoming.map((event) => {
              const days = differenceInDays(new Date(event.date), new Date());
              return (
                <div
                  key={event.id}
                  style={{ padding: "10px 18px", borderTop: "1px solid #e2e2de" }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                    <p style={{ fontSize: 12, fontWeight: 500, color: "#111", letterSpacing: "-0.01em", lineHeight: 1.3 }}>
                      {event.label}
                    </p>
                    <span
                      style={{
                        fontSize: 10, fontWeight: 600, flexShrink: 0,
                        padding: "2px 7px", borderRadius: 100,
                        background: days <= 3 ? "#fef9c3" : "#f3f4f6",
                        color: days <= 3 ? "#854d0e" : "#6b7280",
                      }}
                    >
                      {days === 0 ? "today" : `+${days}d`}
                    </span>
                  </div>
                  <p style={{ fontSize: 11, color: "#888", marginTop: 3 }}>
                    {event.dep.robot?.name} · {format(new Date(event.date), "MMM d")}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
