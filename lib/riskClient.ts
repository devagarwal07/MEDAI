import { Prediction, Patient } from "./types";

export async function fetchRiskForAll(): Promise<Prediction[]> {
  const res = await fetch("/api/risk", { method: "POST" });
  if (!res.ok) throw new Error(`Risk API error: ${res.status}`);
  const data = (await res.json()) as { predictions: Prediction[] };
  return data.predictions;
}

export async function fetchRiskForPatient(patientId: string): Promise<Prediction> {
  const res = await fetch("/api/risk", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ patientId }),
  });
  if (!res.ok) throw new Error(`Risk API error: ${res.status}`);
  const data = (await res.json()) as { predictions: Prediction[] };
  return data.predictions[0];
}

export function riskColor(level: Prediction["riskLevel"]) {
  switch (level) {
    case "critical":
      return "#EF4444";
    case "high":
      return "#F97316";
    case "medium":
      return "#F59E0B";
    default:
      return "#10B981";
  }
}
