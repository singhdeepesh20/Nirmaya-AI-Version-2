export type ReportStatus = "Ready" | "Processing" | "Needs review";
export type ReportCategory = "Laboratory" | "Imaging" | "Clinical note" | "Prescription";

export interface MedicalDocument {
  id: string;
  name: string;
  category: ReportCategory;
  date: string;
  provider: string;
  fileType: string;
  size: string;
  status: ReportStatus;
}

export interface HealthPoint {
  date: string;
  value: number;
}

export interface HealthMetric {
  id: string;
  name: string;
  value: string;
  unit: string;
  change: string;
  direction: "up" | "down" | "steady";
  range: string;
  points: HealthPoint[];
  color: string;
}

export interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  content: string;
  time: string;
}

export interface Conversation {
  id: string;
  title: string;
  date: string;
}
