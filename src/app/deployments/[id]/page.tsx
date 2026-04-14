import { notFound } from "next/navigation";
import { getEnrichedDeployments } from "@/lib/seed-data";
import { RobotStatusBadge, DeploymentStatusBadge } from "@/components/status-badge";
import { eventConfig, mapPinColor, robotAccentColor } from "@/lib/status";
import { format, differenceInDays, isPast } from "date-fns";
import { CheckCircle2, Circle, ArrowLeft } from "lucide-react";
import Link from "next/link";

const docTypeLabel: Record<string, string> = {
  customs:       "Customs declaration",
  insurance:     "Insurance policy",
  shipping_label:"Shipping label",
  test_report:   "Test / cert report",
  ce_marking:    "CE marking",
  cleanroom_cert:"Cleanroom certification",
};

export function generateStaticParams() {
  return getEnrichedDeployments().map((d) => ({ id: d.id }));
}

export default async function DeploymentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const dep = getEnrichedDeployments().find((d) => d.id === id);
  if (!dep) notFound();

  const docsReady = dep.documents?.filter((d) => d.url !== null).length ?? 0;
  const docsTotal = dep.documents?.length ?? 0;
  const pct = docsTotal > 0 ? (docsReady / docsTotal) * 100 : 0;
  const daysActive = dep.status === "active"
    ? differenceInDays(new Date(), new Date(dep.start_date))
    : null;
  const accent = robotAccentColor[dep.robot?.id ?? ""] ?? { bg: "#f3f4f6", text: "#374151" };

  return (
    <div style={{ padding: "32px", maxWidth: 820 }}>

      {/* Back */}
      <Link
        href="/deployments"
        style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11, color: "#888", textDecoration: "none", marginBottom: 24 }}
      >
        <ArrowLeft style={{ width: 12, height: 12 }} /> All deployments
      </Link>

      {/* Header card */}
      <div style={{ background: "#fff", border: "1px solid #e2e2de", padding: "22px 24px", marginBottom: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
          <div
            style={{
              width: 44, height: 44, flexShrink: 0,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20, fontWeight: 700, letterSpacing: "-0.03em",
              background: accent.bg, color: accent.text,
            }}
          >
            {dep.robot?.name[0]}
          </div>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.04em", color: "#111", lineHeight: 1.2 }}>
              {dep.robot?.name}
              <span style={{ color: "#888", fontWeight: 400 }}> · {dep.client_name}</span>
            </h1>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8 }}>
              {dep.robot && <RobotStatusBadge status={dep.robot.status} />}
              <DeploymentStatusBadge status={dep.status} />
            </div>
          </div>
        </div>
      </div>

      {/* Meta row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1, background: "#e2e2de", border: "1px solid #e2e2de", marginBottom: 12 }}>
        {[
          { label: "Location", main: dep.location_name, sub: dep.country },
          {
            label: "Schedule",
            main: `${format(new Date(dep.start_date), "MMM d")} → ${dep.end_date ? format(new Date(dep.end_date), "MMM d, yyyy") : "TBD"}`,
            sub: daysActive !== null ? `Day ${daysActive}` : undefined,
          },
          { label: "Unit", main: dep.robot?.model ?? "—", sub: dep.robot?.serial_number, mono: true },
        ].map(({ label, main, sub, mono }) => (
          <div key={label} style={{ background: "#fff", padding: "14px 18px" }}>
            <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.07em", color: "#aaa", textTransform: "uppercase", marginBottom: 6 }}>
              {label}
            </p>
            <p style={{ fontSize: 13, fontWeight: 600, letterSpacing: "-0.02em", color: "#111" }}>{main}</p>
            {sub && (
              <p style={{ fontSize: 11, color: "#888", marginTop: 2, fontFamily: mono ? "monospace" : undefined }}>
                {sub}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Notes */}
      {dep.notes && (
        <div style={{ background: "#fff", border: "1px solid #e2e2de", padding: "14px 18px", marginBottom: 20 }}>
          <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.07em", color: "#aaa", textTransform: "uppercase", marginBottom: 8 }}>
            Notes
          </p>
          <p style={{ fontSize: 13, color: "#444", lineHeight: 1.7 }}>{dep.notes}</p>
        </div>
      )}

      {/* Timeline + Docs */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 16 }}>

        {/* Timeline */}
        <div>
          <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.07em", color: "#aaa", textTransform: "uppercase", marginBottom: 16 }}>
            Timeline
          </p>
          {dep.timeline_events?.map((event, i) => {
            const past = isPast(new Date(event.date));
            const isLast = i === (dep.timeline_events?.length ?? 0) - 1;
            const cfg = eventConfig[event.event_type];
            return (
              <div key={event.id} style={{ display: "flex", gap: 14 }}>
                {/* Spine */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 24 }}>
                  <div
                    style={{
                      width: 24, height: 24, flexShrink: 0,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 11, fontWeight: 600,
                      background: past ? "#111" : "#f4f4f2",
                      color: past ? "#fff" : "#aaa",
                      border: `1px solid ${past ? "#111" : "#e2e2de"}`,
                    }}
                  >
                    {cfg.icon}
                  </div>
                  {!isLast && (
                    <div style={{ width: 1, flex: 1, minHeight: 20, margin: "4px 0", background: past ? "#ccc" : "#e2e2de" }} />
                  )}
                </div>
                {/* Content */}
                <div style={{ flex: 1, paddingBottom: isLast ? 0 : 20 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <p style={{ fontSize: 13, fontWeight: 600, letterSpacing: "-0.02em", color: past ? "#111" : "#aaa" }}>
                      {event.label}
                    </p>
                    {!past && (
                      <span style={{ fontSize: 10, color: "#bbb", fontWeight: 400 }}>scheduled</span>
                    )}
                  </div>
                  <p style={{ fontSize: 11, color: "#888", marginTop: 2 }}>
                    {format(new Date(event.date), "MMM d, yyyy · h:mm a")}
                  </p>
                  {event.notes && (
                    <p style={{ fontSize: 11, color: "#888", marginTop: 6, lineHeight: 1.6, borderLeft: "2px solid #e2e2de", paddingLeft: 10, maxWidth: 380 }}>
                      {event.notes}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Documents */}
        <div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.07em", color: "#aaa", textTransform: "uppercase" }}>
              Documents
            </p>
            <span style={{ fontSize: 11, color: "#888" }}>{docsReady}/{docsTotal}</span>
          </div>

          {/* Progress bar */}
          <div style={{ height: 3, background: "#efefed", marginBottom: 12 }}>
            <div style={{ width: `${pct}%`, height: "100%", background: pct === 100 ? "#16a34a" : "#111", transition: "width 0.3s" }} />
          </div>

          {docsTotal > 0 && (
            <div style={{ border: "1px solid #e2e2de" }}>
              {dep.documents?.map((doc) => (
                <div
                  key={doc.id}
                  style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: "10px 14px", borderBottom: "1px solid #e2e2de",
                  }}
                >
                  {doc.url ? (
                    <CheckCircle2 style={{ width: 14, height: 14, color: "#16a34a", flexShrink: 0 }} />
                  ) : (
                    <Circle style={{ width: 14, height: 14, color: "#d1d5db", flexShrink: 0 }} />
                  )}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 12, fontWeight: 500, color: doc.url ? "#111" : "#aaa", lineHeight: 1.3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {doc.name}
                    </p>
                    <p style={{ fontSize: 10, color: "#bbb", marginTop: 1 }}>{docTypeLabel[doc.doc_type]}</p>
                  </div>
                  <span style={{ fontSize: 10, color: "#bbb", flexShrink: 0 }}>
                    {doc.url === "#" ? "Ready" : doc.url ? "View" : "Pending"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
