import { robots, getRobotWithDeployment } from "@/lib/seed-data";
import { RobotStatusBadge } from "@/components/status-badge";
import { robotAccentColor } from "@/lib/status";
import { format, differenceInDays } from "date-fns";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function FleetPage() {
  const fleet = robots.map((r) => {
    const { deployment } = getRobotWithDeployment(r.id);
    return { robot: r, deployment };
  });

  return (
    <div className="px-8 py-8">

      {/* Page header */}
      <div className="mb-8">
        <p style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.07em", color: "#888", textTransform: "uppercase", marginBottom: 6 }}>
          {robots.length} units
        </p>
        <h1 style={{ fontSize: 26, fontWeight: 600, letterSpacing: "-0.04em", color: "#111", lineHeight: 1 }}>
          Fleet
        </h1>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-2 gap-3">
        {fleet.map(({ robot, deployment }) => {
          const accent = robotAccentColor[robot.id] ?? { bg: "#f3f4f6", text: "#374151" };
          const daysActive = deployment
            ? differenceInDays(new Date(), new Date(deployment.start_date))
            : null;

          return (
            <div
              key={robot.id}
              style={{
                background: "#fff",
                border: "1px solid #e2e2de",
                padding: "20px 22px",
              }}
            >
              {/* Top: avatar + name + badge */}
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 15,
                      fontWeight: 700,
                      letterSpacing: "-0.03em",
                      background: accent.bg,
                      color: accent.text,
                      flexShrink: 0,
                    }}
                  >
                    {robot.name[0]}
                  </div>
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 600, letterSpacing: "-0.03em", color: "#111", lineHeight: 1.2 }}>
                      {robot.name}
                    </p>
                    <p style={{ fontSize: 11, color: "#888", marginTop: 2 }}>{robot.model}</p>
                  </div>
                </div>
                <RobotStatusBadge status={robot.status} />
              </div>

              {/* Serial */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "7px 10px",
                  background: "#f4f4f2",
                  marginBottom: 16,
                }}
              >
                <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.06em", color: "#aaa", textTransform: "uppercase" }}>S/N</span>
                <span style={{ fontSize: 11, fontFamily: "monospace", color: "#555" }}>{robot.serial_number}</span>
              </div>

              {/* Deployment */}
              {deployment ? (
                <div style={{ borderTop: "1px solid #e2e2de", paddingTop: 14 }}>
                  <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.07em", color: "#aaa", textTransform: "uppercase", marginBottom: 8 }}>
                    Current deployment
                  </p>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
                    <div>
                      <p style={{ fontSize: 13, fontWeight: 600, letterSpacing: "-0.02em", color: "#111" }}>
                        {deployment.client_name}
                      </p>
                      <p style={{ fontSize: 11, color: "#888", marginTop: 2 }}>{deployment.location_name}</p>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
                        <span style={{ fontSize: 11, color: "#555" }}>
                          {format(new Date(deployment.start_date), "MMM d")}
                          {deployment.end_date ? ` → ${format(new Date(deployment.end_date), "MMM d")}` : " → TBD"}
                        </span>
                        {daysActive !== null && daysActive > 0 && (
                          <span
                            style={{
                              fontSize: 10,
                              fontWeight: 500,
                              padding: "1px 7px",
                              borderRadius: 100,
                              background: "#f3f4f6",
                              color: "#6b7280",
                            }}
                          >
                            Day {daysActive}
                          </span>
                        )}
                      </div>
                    </div>
                    <Link
                      href={`/deployments/${deployment.id}`}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 28,
                        height: 28,
                        background: "#111",
                        color: "#fff",
                        flexShrink: 0,
                        textDecoration: "none",
                      }}
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ) : (
                <div style={{ borderTop: "1px solid #e2e2de", paddingTop: 14 }}>
                  <p style={{ fontSize: 12, color: "#aaa" }}>No active deployment</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
