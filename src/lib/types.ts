export type RobotStatus =
  | "at_hq"
  | "in_transit"
  | "active_demo"
  | "maintenance"
  | "returned";

export type DeploymentStatus =
  | "planned"
  | "active"
  | "completed"
  | "cancelled";

export type EventType =
  | "shipped"
  | "arrived"
  | "demo_started"
  | "demo_completed"
  | "maintenance"
  | "firmware_update"
  | "returned";

export type DocType =
  | "customs"
  | "insurance"
  | "shipping_label"
  | "test_report"
  | "ce_marking"
  | "cleanroom_cert";

export interface Robot {
  id: string;
  name: string;
  model: string;
  serial_number: string;
  status: RobotStatus;
  created_at: string;
}

export interface Deployment {
  id: string;
  robot_id: string;
  client_name: string;
  location_name: string;
  lat: number;
  lng: number;
  country: string;
  status: DeploymentStatus;
  start_date: string;
  end_date: string | null;
  notes: string | null;
  robot?: Robot;
  timeline_events?: TimelineEvent[];
  documents?: Document[];
}

export interface TimelineEvent {
  id: string;
  deployment_id: string;
  robot_id: string;
  event_type: EventType;
  label: string;
  date: string;
  notes: string | null;
  created_at: string;
}

export interface Document {
  id: string;
  deployment_id: string;
  doc_type: DocType;
  name: string;
  url: string | null;
}
