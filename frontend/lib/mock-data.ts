import type { Conversation, HealthMetric, MedicalDocument } from "@/types";

// All names, records, and measurements in this file are fictional demo content.
export const demoProfile = {
  name: "Avery Morgan",
  initials: "AM",
  email: "avery.morgan@example.test",
  location: "Portland, Oregon",
  birthday: "June 14, 1992",
  phone: "+1 (503) 555-0148",
  memberSince: "January 2026",
};

export const documents: MedicalDocument[] = [
  { id: "r-01", name: "Complete blood count", category: "Laboratory", date: "December 18, 2026", provider: "Northstar Diagnostics", fileType: "PDF", size: "1.8 MB", status: "Ready" },
  { id: "r-02", name: "Vitamin D panel", category: "Laboratory", date: "December 12, 2026", provider: "Northstar Diagnostics", fileType: "PDF", size: "842 KB", status: "Ready" },
  { id: "r-03", name: "Annual wellness summary", category: "Clinical note", date: "November 28, 2026", provider: "Harborview Family Practice", fileType: "PDF", size: "2.4 MB", status: "Ready" },
  { id: "r-04", name: "Chest radiograph report", category: "Imaging", date: "November 09, 2026", provider: "Cedar Imaging Center", fileType: "PDF", size: "3.1 MB", status: "Ready" },
  { id: "r-05", name: "Lipid profile", category: "Laboratory", date: "October 21, 2026", provider: "Northstar Diagnostics", fileType: "PDF", size: "1.2 MB", status: "Ready" },
  { id: "r-06", name: "Medication summary", category: "Prescription", date: "October 08, 2026", provider: "Harborview Family Practice", fileType: "PDF", size: "618 KB", status: "Needs review" },
  { id: "r-07", name: "Metabolic panel", category: "Laboratory", date: "September 17, 2026", provider: "Northstar Diagnostics", fileType: "PDF", size: "1.4 MB", status: "Ready" },
  { id: "r-08", name: "Visit notes", category: "Clinical note", date: "September 03, 2026", provider: "Harborview Family Practice", fileType: "PDF", size: "1.1 MB", status: "Processing" },
];

export const metrics: HealthMetric[] = [
  {
    id: "hemoglobin", name: "Hemoglobin", value: "13.8", unit: "g/dL", change: "+0.4 since Aug", direction: "up", range: "Reference 12.0–16.0 g/dL", color: "#167d70",
    points: [{ date: "Aug", value: 13.1 }, { date: "Sep", value: 13.4 }, { date: "Oct", value: 13.2 }, { date: "Nov", value: 13.6 }, { date: "Dec", value: 13.8 }],
  },
  {
    id: "vitamin-d", name: "Vitamin D", value: "34", unit: "ng/mL", change: "+6 since Aug", direction: "up", range: "Reference 30–100 ng/mL", color: "#c58a43",
    points: [{ date: "Aug", value: 28 }, { date: "Sep", value: 30 }, { date: "Oct", value: 31 }, { date: "Nov", value: 32 }, { date: "Dec", value: 34 }],
  },
  {
    id: "glucose", name: "Fasting glucose", value: "91", unit: "mg/dL", change: "−3 since Aug", direction: "down", range: "Reference 70–99 mg/dL", color: "#6480a6",
    points: [{ date: "Aug", value: 96 }, { date: "Sep", value: 94 }, { date: "Oct", value: 95 }, { date: "Nov", value: 92 }, { date: "Dec", value: 91 }],
  },
  {
    id: "cholesterol", name: "Total cholesterol", value: "176", unit: "mg/dL", change: "−8 since Aug", direction: "down", range: "Reference <200 mg/dL", color: "#806ba3",
    points: [{ date: "Aug", value: 188 }, { date: "Sep", value: 184 }, { date: "Oct", value: 181 }, { date: "Nov", value: 179 }, { date: "Dec", value: 176 }],
  },
  {
    id: "tsh", name: "TSH", value: "2.1", unit: "mIU/L", change: "Within range", direction: "steady", range: "Reference 0.4–4.0 mIU/L", color: "#558a70",
    points: [{ date: "Aug", value: 2.4 }, { date: "Sep", value: 2.2 }, { date: "Oct", value: 2.3 }, { date: "Nov", value: 2.0 }, { date: "Dec", value: 2.1 }],
  },
];

export const conversations: Conversation[] = [
  { id: "c-01", title: "Understanding my blood panel", date: "Today" },
  { id: "c-02", title: "Vitamin D over time", date: "Yesterday" },
  { id: "c-03", title: "Preparing for my annual visit", date: "May 20" },
  { id: "c-04", title: "What does TSH measure?", date: "May 16" },
];

export const activityItems = [
  { title: "Complete blood count added", detail: "Dec 18 · Northstar Diagnostics", icon: "file" },
  { title: "Viewed Vitamin D panel", detail: "Dec 16 · 2:42 PM", icon: "eye" },
  { title: "Asked about a blood panel", detail: "Dec 15 · AI assistant", icon: "chat" },
];

export const syntheticNotice = "Illustrative demo data only. These fictional values are not medical advice or actual patient measurements.";
