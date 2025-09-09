import { Contribution, FeatureVector, Patient, Prediction } from "../types";
import { extractFeatures, featureNotes } from "./features";
import fs from "fs";
import path from "path";

// Simple, interpretable linear model with logistic link.
// Default weights (fallback). Can be replaced by persisted weights in public/model/weights.json
const DEFAULT_WEIGHTS: Record<string, number> = {
  bias: -0.2,
  age: 0.25,
  hr: 0.35,
  rr: 0.35,
  temp: 0.2,
  spo2: -0.6, // higher SpO2 reduces risk
  sbp: 0.15,
  dbp: 0.1,
  bnp: 0.5,
  creatinine: 0.4,
  sodium: -0.3, // higher sodium closer to normal reduces risk
  hemoglobin: -0.2,
  wbc: 0.25,
  pco2: 0.25,
  ph: -0.8, // lower pH = higher risk
  lactate: 0.5,
  hba1c: 0.25,
  glucose: 0.15,
  microalbumin: 0.15,
  troponin: 0.6,
};

let weightsCache: Record<string, number> | null = null;
function getWeights(): Record<string, number> {
  if (weightsCache) return weightsCache;
  try {
    const p = path.join(process.cwd(), "public", "model", "weights.json");
    if (fs.existsSync(p)) {
      const raw = fs.readFileSync(p, "utf-8");
      const parsed = JSON.parse(raw) as Record<string, number>;
      // Basic validation: must contain bias
      if (typeof parsed.bias === "number") {
        weightsCache = parsed;
        return weightsCache;
      }
    }
  } catch {
    // ignore and use defaults
  }
  weightsCache = DEFAULT_WEIGHTS;
  return weightsCache;
}

function sigmoid(z: number): number {
  return 1 / (1 + Math.exp(-z));
}

export function scoreFeatures(fv: FeatureVector) {
  const WEIGHTS = getWeights();
  let z = WEIGHTS.bias ?? 0;
  const contributions: Contribution[] = [];
  for (const [k, v] of Object.entries(fv)) {
    if (k === "bias") continue;
    const w = WEIGHTS[k] ?? 0;
    const c = v * w;
    if (w !== 0 && Number.isFinite(c)) {
      contributions.push({
        feature: k,
        value: v,
        weight: w,
        contribution: c,
        clinicianNote: featureNotes[k] || "",
      });
    }
    z += c;
  }
  const probability = sigmoid(z);
  return { probability, contributions: contributions.sort((a, b) => Math.abs(b.contribution) - Math.abs(a.contribution)) };
}

function bucket(prob: number): Prediction["riskLevel"] {
  if (prob >= 0.85) return "critical";
  if (prob >= 0.65) return "high";
  if (prob >= 0.35) return "medium";
  return "low";
}

function recommend(level: Prediction["riskLevel"], topFactors: Contribution[]): string[] {
  const actions: string[] = [];
  if (level === "critical" || level === "high") {
    actions.push("Escalate care team outreach within 24h");
    actions.push("Medication review and optimization");
  }
  if (topFactors.find(f => f.feature === "spo2" && f.contribution < 0) === undefined) {
    // low SpO2 would have positive contribution (since weight is negative); check oxygen if risk high
    if (level !== "low") actions.push("Check oxygen saturation and respiratory status");
  }
  if (topFactors.some(f => ["bnp", "creatinine", "lactate", "troponin"].includes(f.feature))) {
    actions.push("Order/Review labs and trending biomarkers");
  }
  actions.push("Schedule follow-up and reinforce adherence");
  return actions;
}

export function predictPatient(p: Patient): Prediction {
  const fv = extractFeatures(p);
  const { probability, contributions } = scoreFeatures(fv);
  const riskLevel = bucket(probability);
  const topFactors = contributions.slice(0, 5);
  const recommendedActions = recommend(riskLevel, topFactors);
  return {
    patientId: p.id,
    probability,
    riskLevel,
    topFactors,
    recommendedActions,
  };
}

export function predictBatch(patients: Patient[]): Prediction[] {
  return patients.map(predictPatient);
}
