import { Patient, Vitals, RecentLabs } from "../types";

function parseKV(text: string): Record<string, string> {
  const out: Record<string, string> = {};
  text.split(/\r?\n/).forEach((line) => {
    const m = line.match(/^\s*([A-Za-z0-9_\- ]+)\s*[:=]\s*(.+)$/);
    if (m) {
      out[m[1].trim().toLowerCase()] = m[2].trim();
    }
  });
  return out;
}

function toNumber(x?: string): number | undefined {
  if (!x) return undefined;
  const v = Number(String(x).replace(/[^0-9.\-eE]/g, ""));
  return Number.isFinite(v) ? v : undefined;
}

function pickLatest(rows: Record<string, string>[]): Record<string, string> | null {
  if (!rows.length) return null;
  // naive: choose last row
  return rows[rows.length - 1];
}

function parseCSV(text: string): Record<string, string>[] {
  const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) return [];
  const headers = lines[0].split(",").map((h) => h.trim().toLowerCase());
  const out: Record<string, string>[] = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(",").map((c) => c.trim());
    const row: Record<string, string> = {};
    headers.forEach((h, idx) => (row[h] = cols[idx] ?? ""));
    out.push(row);
  }
  return out;
}

export type ParseOptions = { period?: "30days" | "60days" | "90days" | "180days" };

export async function parseReportToPatient(buffer: Buffer, filename?: string, opts?: ParseOptions): Promise<Patient> {
  const name = filename || "report";
  const text = buffer.toString("utf-8");
  let patient: Patient | null = null;

  // Try JSON
  try {
    const json = JSON.parse(text);
    if (json && typeof json === "object" && (json.vitalSigns || json.recentLabs || json.age)) {
      patient = json as Patient;
    }
  } catch {
    // not JSON
  }

  // Try CSV (take latest row as snapshot)
  if (!patient && /\.csv$/i.test(name)) {
    const rows = parseCSV(text);
    const latest = pickLatest(rows);
    if (latest) {
      patient = fromRow(latest);
    }
  }

  // Try KV text
  if (!patient) {
    const kv = parseKV(text);
    if (Object.keys(kv).length) {
      patient = fromKV(kv);
    }
  }

  // Fallback empty shell
  if (!patient) {
    patient = { id: `UPLOAD-${Date.now()}`, name: name } as Patient;
  }

  // ensure basic fields exist
  patient.id = patient.id || `UPLOAD-${Date.now()}`;
  patient.name = patient.name || name;
  return patient;
}

function fromRow(row: Record<string, string>): Patient {
  const vitals: Vitals = {
    heartRate: toNumber(row["heartrate"]) ?? toNumber(row["hr"]) ?? undefined,
    bloodPressure: row["bloodpressure"] || row["bp"] || undefined,
    oxygenSat: toNumber(row["oxygensat"]) ?? toNumber(row["spo2"]) ?? undefined,
    temperature: toNumber(row["temperature"]) ?? toNumber(row["temp"]) ?? undefined,
    respiratoryRate: toNumber(row["respiratoryrate"]) ?? toNumber(row["rr"]) ?? undefined,
  };
  const labs: RecentLabs = {
    bnp: toNumber(row["bnp"]),
    creatinine: toNumber(row["creatinine"]),
    sodium: toNumber(row["sodium"]),
    hemoglobin: toNumber(row["hemoglobin"]),
    wbc: toNumber(row["wbc"]),
    pco2: toNumber(row["pco2"]),
    ph: toNumber(row["ph"]),
    lactate: toNumber(row["lactate"]),
    hba1c: toNumber(row["hba1c"]),
    glucose: toNumber(row["glucose"]),
    microalbumin: toNumber(row["microalbumin"]),
    troponin: toNumber(row["troponin"]),
  };
  const p: Patient = {
    id: row["id"] || `UPLOAD-${Date.now()}`,
    name: row["name"] || "Uploaded Patient",
    age: toNumber(row["age"]) || undefined,
    vitalSigns: cleanVitals(vitals),
    recentLabs: cleanLabs(labs),
  } as Patient;
  return p;
}

function fromKV(kv: Record<string, string>): Patient {
  const vitals: Vitals = {
    heartRate: toNumber(kv["heartrate"]) ?? toNumber(kv["hr"]) ?? undefined,
    bloodPressure: kv["bloodpressure"] || kv["bp"] || undefined,
    oxygenSat: toNumber(kv["oxygensat"]) ?? toNumber(kv["spo2"]) ?? undefined,
    temperature: toNumber(kv["temperature"]) ?? toNumber(kv["temp"]) ?? undefined,
    respiratoryRate: toNumber(kv["respiratoryrate"]) ?? toNumber(kv["rr"]) ?? undefined,
  };
  const labs: RecentLabs = {
    bnp: toNumber(kv["bnp"]),
    creatinine: toNumber(kv["creatinine"]),
    sodium: toNumber(kv["sodium"]),
    hemoglobin: toNumber(kv["hemoglobin"]),
    wbc: toNumber(kv["wbc"]),
    pco2: toNumber(kv["pco2"]),
    ph: toNumber(kv["ph"]),
    lactate: toNumber(kv["lactate"]),
    hba1c: toNumber(kv["hba1c"]),
    glucose: toNumber(kv["glucose"]),
    microalbumin: toNumber(kv["microalbumin"]),
    troponin: toNumber(kv["troponin"]),
  };
  const p: Patient = {
    id: kv["id"] || `UPLOAD-${Date.now()}`,
    name: kv["name"] || "Uploaded Patient",
    age: toNumber(kv["age"]) || undefined,
    vitalSigns: cleanVitals(vitals),
    recentLabs: cleanLabs(labs),
  } as Patient;
  return p;
}

function cleanVitals(v: Vitals): Vitals | undefined {
  const c: Vitals = {};
  if (v.heartRate !== undefined) c.heartRate = v.heartRate;
  if (v.bloodPressure) c.bloodPressure = v.bloodPressure;
  if (v.oxygenSat !== undefined) c.oxygenSat = v.oxygenSat;
  if (v.temperature !== undefined) c.temperature = v.temperature;
  if (v.respiratoryRate !== undefined) c.respiratoryRate = v.respiratoryRate;
  return Object.keys(c).length ? c : undefined;
}

function cleanLabs(l: RecentLabs): RecentLabs | undefined {
  const c: RecentLabs = {};
  for (const [k, v] of Object.entries(l)) {
    if (v !== undefined && v !== null && Number.isFinite(v)) {
      (c as any)[k] = v;
    }
  }
  return Object.keys(c).length ? c : undefined;
}

export type ValidationIssue = { field: string; message: string; severity: "error" | "warning" };
export type ValidationResult = { valid: boolean; errors: ValidationIssue[]; warnings: ValidationIssue[] };

function checkRange(name: string, val: number | undefined, min: number, max: number, units?: string): ValidationIssue | null {
  if (val === undefined) return null;
  if (!Number.isFinite(val)) return { field: name, message: `"${name}" is not a valid number`, severity: "error" };
  if (val < min || val > max) return { field: name, message: `${name}=${val}${units ? " " + units : ""} outside expected range [${min}, ${max}]`, severity: "warning" };
  return null;
}

export function validatePatientData(p: Patient): ValidationResult {
  const errors: ValidationIssue[] = [];
  const warnings: ValidationIssue[] = [];

  // Basic presence
  if (!p.id) errors.push({ field: "id", message: "Patient id missing", severity: "error" });
  if (!p.name) warnings.push({ field: "name", message: "Patient name missing", severity: "warning" });

  // Age
  if (p.age !== undefined) {
    const ageErr = checkRange("age", p.age, 0, 120, "years");
    if (ageErr) (ageErr.severity === "error" ? errors : warnings).push(ageErr);
  }

  const v = p.vitalSigns || {};
  const labs = p.recentLabs || {} as any;

  // Vitals ranges
  const hrI = checkRange("heartRate", v.heartRate, 30, 220, "bpm"); if (hrI) warnings.push(hrI);
  const rrI = checkRange("respiratoryRate", v.respiratoryRate, 5, 60, "/min"); if (rrI) warnings.push(rrI);
  const tempI = checkRange("temperature", v.temperature, 30, 43, "°C"); if (tempI) warnings.push(tempI);
  const spo2I = checkRange("oxygenSat", v.oxygenSat, 50, 100, "%"); if (spo2I) warnings.push(spo2I);
  if (v.bloodPressure) {
    const m = String(v.bloodPressure).match(/(\d{2,3})\s*\/\s*(\d{2,3})/);
    if (!m) {
      warnings.push({ field: "bloodPressure", message: "Blood pressure format should be like 120/80", severity: "warning" });
    } else {
      const sbp = Number(m[1]); const dbp = Number(m[2]);
      const sbpI = checkRange("sbp", sbp, 60, 260, "mmHg"); if (sbpI) warnings.push(sbpI);
      const dbpI = checkRange("dbp", dbp, 30, 150, "mmHg"); if (dbpI) warnings.push(dbpI);
    }
  }

  // Labs plausible ranges
  const labRanges: Record<string, [number, number, string?]> = {
    bnp: [0, 100000, "pg/mL"],
    creatinine: [0, 20, "mg/dL"],
    sodium: [110, 170, "mmol/L"],
    hemoglobin: [5, 20, "g/dL"],
    wbc: [0.5, 200, "10^9/L"],
    pco2: [10, 100, "mmHg"],
    ph: [6.8, 7.8, ""],
    lactate: [0, 20, "mmol/L"],
    hba1c: [3, 20, "%"],
    glucose: [30, 1000, "mg/dL"],
    microalbumin: [0, 5000, "mg/g"],
    troponin: [0, 100, "ng/mL"],
  };
  for (const [k, [lo, hi, u]] of Object.entries(labRanges)) {
    const val = labs[k];
    if (val !== undefined) {
      const issue = checkRange(k, Number(val), lo, hi, u);
      if (issue) warnings.push(issue);
    }
  }

  // Require at least one vital or lab present to run
  const hasVitals = v && Object.keys(v).length > 0;
  const hasLabs = labs && Object.keys(labs).length > 0;
  if (!hasVitals && !hasLabs && p.age === undefined) {
    errors.push({ field: "patient", message: "No usable data found. Provide age, vitals, or labs.", severity: "error" });
  }

  return { valid: errors.length === 0, errors, warnings };
}
