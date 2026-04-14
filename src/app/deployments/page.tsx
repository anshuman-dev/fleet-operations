import { getEnrichedDeployments } from "@/lib/seed-data";
import { DeploymentStatusBadge } from "@/components/status-badge";
import { robotAccentColor } from "@/lib/status";
import { format, differenceInDays } from "date-fns";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function DeploymentsPage() {
  const deployments = getEnrichedDeployments();
  const order = { active: 0, planned: 1, completed: 2, cancelled: 3 };
  const sorted = [...deployments].sort((a, b) => order[a.status] - order[b.status]);

  return (
    <div style={{ padding: "32px" }}>

      {/* Header */}
      <div style={{ marginBottom: 28, paddingBottom: 22, borderBottom: "1px solid #e2e2de" }}>
        <p style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.07em", color: "#888", textTransform: "uppercase", marginBottom: 6 }}>
          {deployments.length} deployments
        </p>
        <h1 style={{ fontSize: 26, fontWeight: 600, letterSpacing: "-0.04em", color: "#111", lineHeight: 1 }}>
          Deployments
        </h1>
      </div>

      {/* Table */}
      <div style={{ border: "1px solid #e2e2de" }}>

        {/* Head */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "36px 1fr 1fr 140px 96px 120px 32px",
            gap: "0 16px",
            padding: "9px 16px",
            borderBottom: "1px solid #e2e2de",
            background: "#fafafa",
          }}
        >
          {["", "Unit", "Client", "Schedule", "Docs", "Status", ""].map((h, i) => (
            <span key={i} style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.07em", color: "#aaa", textTransform: "uppercase" }}>
              {h}
            </span>
          ))}
        </div>

        {/* Rows */}
        {sorted.map((dep) => {
          const docsReady = dep.documents?.filter((d) => d.url !== null).length ?? 0;
          const docsTotal = dep.documents?.length ?? 0;
          const pct = docsTotal > 0 ? (docsReady / docsTotal) * 100 : 0;
          const daysActive = dep.status === "active"
            ? differenceInDays(new Date(), new Date(dep.start_date))
            : null;
          const accent = robotAccentColor[dep.robot?.id ?? ""] ?? { bg: "#f3f4f6", text: "#374151" };

          return (
            <Link
              key={dep.id}
              href={`/deployments/${dep.id}`}
              style={{
                display: "grid",
                gridTemplateColumns: "36px 1fr 1fr 140px 96px 120px 32px",
                gap: "0 16px",
                alignItems: "center",
                padding: "13px 16px",
                borderBottom: "1px solid #e2e2de",
                textDecoration: "none",
                background: "#fff",
                transition: "background 0.1s",
              }}
              className="hover:bg-[#fafafa]"
            >
              {/* Avatar */}
              <div
                style={{
                  width: 28, height: 28,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, fontWeight: 700, letterSpacing: "-0.03em",
                  background: accent.bg, color: accent.text, flexShrink: 0,
                }}
              >
                {dep.robot?.name[0]}
              </div>

              {/* Unit */}
              <div>
                <p style={{ fontSize: 13, fontWeight: 600, color: "#111", letterSpacing: "-0.02em" }}>{dep.robot?.name}</p>
                <p style={{ fontSize: 11, color: "#888" }}>{dep.robot?.model}</p>
              </div>

              {/* Client */}
              <div>
                <p style={{ fontSize: 13, fontWeight: 500, color: "#111", letterSpacing: "-0.01em" }}>{dep.client_name}</p>
                <p style={{ fontSize: 11, color: "#888" }}>{dep.location_name}</p>
              </div>

              {/* Schedule */}
              <div>
                <p style={{ fontSize: 12, color: "#333" }}>
                  {format(new Date(dep.start_date), "MMM d")}
                  {dep.end_date ? ` → ${format(new Date(dep.end_date), "MMM d")}` : " → TBD"}
                </p>
                {daysActive !== null && daysActive > 0 && (
                  <p style={{ fontSize: 10, color: "#888", marginTop: 2 }}>Day {daysActive}</p>
                )}
              </div>

              {/* Docs */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 10, color: "#888" }}>{docsReady}/{docsTotal} ready</span>
                </div>
                <div style={{ height: 3, background: "#efefed" }}>
                  <div style={{ width: `${pct}%`, height: "100%", background: pct === 100 ? "#16a34a" : "#111" }} />
                </div>
              </div>

              {/* Status */}
              <DeploymentStatusBadge status={dep.status} />

              {/* Arrow */}
              <div
                style={{
                  width: 24, height: 24,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: "#f4f4f2", color: "#888",
                }}
              >
                <ArrowUpRight style={{ width: 12, height: 12 }} />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
