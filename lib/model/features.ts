import { FeatureVector, Patient, RecentLabs, Vitals } from "../types";

function parseBloodPressure(bp?: string): { systolic?: number; diastolic?: number } {
  if (!bp) return {};
  const m = bp.match(/(\d{2,3})\s*\/\s*(\d{2,3})/);
  if (!m) return {};
  const systolic = Number(m[1]);
  const diastolic = Number(m[2]);
  return { systolic, diastolic };
}

function num(x: unknown): number | undefined {
  const v = typeof x === "string" ? Number(x) : x;
  return typeof v === "number" && Number.isFinite(v) ? v : undefined;
}

export function extractFeatures(p: Patient): FeatureVector {
  const vitals: Vitals | undefined = p.vitalSigns;
  const labs: RecentLabs | undefined = p.recentLabs;

  const { systolic, diastolic } = parseBloodPressure(vitals?.bloodPressure);

  const fv: FeatureVector = {
    bias: 1,
    age: num(p.age) ?? 0,
    hr: num(vitals?.heartRate) ?? 0,
    rr: num(vitals?.respiratoryRate) ?? 0,
    temp: num(vitals?.temperature) ?? 0,
    spo2: num(vitals?.oxygenSat) ?? 0,
    sbp: num(systolic) ?? 0,
    dbp: num(diastolic) ?? 0,
    bnp: num(labs?.bnp) ?? 0,
    creatinine: num(labs?.creatinine) ?? 0,
    sodium: num(labs?.sodium) ?? 0,
    hemoglobin: num(labs?.hemoglobin) ?? 0,
    wbc: num(labs?.wbc) ?? 0,
    pco2: num(labs?.pco2) ?? 0,
    ph: num(labs?.ph) ?? 0,
    lactate: num(labs?.lactate) ?? 0,
    hba1c: num(labs?.hba1c) ?? 0,
    glucose: num(labs?.glucose) ?? 0,
    microalbumin: num(labs?.microalbumin) ?? 0,
    troponin: num(labs?.troponin) ?? 0,
  };

  // Basic normalization / centering for interpretability (z-ish scores with rough anchors)
  const anchors: Record<string, { mean: number; scale: number; note: string }> = {
    age: { mean: 60, scale: 20, note: "Older age increases risk" },
    hr: { mean: 75, scale: 15, note: "High HR suggests stress/instability" },
    rr: { mean: 16, scale: 4, note: "High RR suggests respiratory distress" },
    temp: { mean: 36.8, scale: 0.7, note: "Fever can indicate infection" },
    spo2: { mean: 97, scale: 2, note: "Low SpO2 increases risk" },
    sbp: { mean: 125, scale: 15, note: "Hypertension is a risk factor" },
    dbp: { mean: 80, scale: 10, note: "Hypertension is a risk factor" },
    bnp: { mean: 100, scale: 100, note: "Elevated BNP suggests HF" },
    creatinine: { mean: 1.0, scale: 0.5, note: "Renal dysfunction increases risk" },
    sodium: { mean: 138, scale: 3, note: "Hyponatremia increases risk" },
    hemoglobin: { mean: 13.5, scale: 1.5, note: "Anemia increases risk" },
    wbc: { mean: 9.0, scale: 3, note: "Leukocytosis suggests infection" },
    pco2: { mean: 40, scale: 5, note: "Hypercapnia suggests respiratory failure" },
    ph: { mean: 7.4, scale: 0.05, note: "Acidemia increases risk" },
    lactate: { mean: 1.5, scale: 0.7, note: "Elevated lactate = hypoperfusion" },
    hba1c: { mean: 7.0, scale: 1.0, note: "Poor glycemic control increases risk" },
    glucose: { mean: 110, scale: 30, note: "Hyperglycemia increases risk" },
    microalbumin: { mean: 30, scale: 30, note: "Nephropathy marker" },
    troponin: { mean: 0.01, scale: 0.02, note: "Myocardial injury increases risk" },
  };

  const normalized: FeatureVector = { bias: 1 };
  for (const [k, v] of Object.entries(fv)) {
    if (k === "bias") continue;
    const a = anchors[k];
    if (a && v !== undefined) {
      normalized[k] = (v - a.mean) / a.scale;
    } else if (v !== undefined) {
      normalized[k] = v;
    }
  }

  return normalized;
}

export const featureNotes: Record<string, string> = {
  age: "Older age increases risk",
  hr: "High heart rate suggests hemodynamic stress",
  rr: "High respiratory rate suggests distress",
  temp: "Fever or hypothermia increase risk",
  spo2: "Low oxygen saturation increases risk",
  sbp: "High SBP increases risk; very low also concerning",
  dbp: "High DBP increases risk",
  bnp: "Elevated BNP indicates heart failure stress",
  creatinine: "Renal dysfunction elevates risk",
  sodium: "Low sodium often correlates with severity",
  hemoglobin: "Anemia reduces oxygen delivery",
  wbc: "Leukocytosis suggests infection/inflammation",
  pco2: "Hypercapnia in COPD/resp failure",
  ph: "Acidemia indicates metabolic/resp compromise",
  lactate: "Elevated lactate indicates hypoperfusion",
  hba1c: "Poor long-term glycemic control",
  glucose: "Acute hyperglycemia risk",
  microalbumin: "Renal microvascular damage",
  troponin: "Myocardial injury risk",
};
