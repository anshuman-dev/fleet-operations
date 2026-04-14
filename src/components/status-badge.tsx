import { robotStatusConfig, deploymentStatusConfig } from "@/lib/status";
import type { RobotStatus, DeploymentStatus } from "@/lib/types";

export function RobotStatusBadge({ status }: { status: RobotStatus }) {
  const c = robotStatusConfig[status];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        padding: "3px 10px",
        borderRadius: 100,
        fontSize: 11,
        fontWeight: 500,
        letterSpacing: "-0.01em",
        background: c.bg,
        color: c.text,
        whiteSpace: "nowrap",
      }}
    >
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: c.dot, flexShrink: 0 }} />
      {c.label}
    </span>
  );
}

export function DeploymentStatusBadge({ status }: { status: DeploymentStatus }) {
  const c = deploymentStatusConfig[status];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "3px 10px",
        borderRadius: 100,
        fontSize: 11,
        fontWeight: 500,
        letterSpacing: "-0.01em",
        background: c.bg,
        color: c.text,
        whiteSpace: "nowrap",
      }}
    >
      {c.label}
    </span>
  );
}
