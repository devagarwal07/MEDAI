export type Vitals = {
  heartRate?: number;
  bloodPressure?: string; // e.g., "120/80"
  oxygenSat?: number;
  temperature?: number;
  respiratoryRate?: number;
};

export type RecentLabs = Record<string, number | string | undefined> & {
  bnp?: number;
  creatinine?: number;
  sodium?: number;
  hemoglobin?: number;
  wbc?: number;
  pco2?: number;
  ph?: number;
  lactate?: number;
  hba1c?: number;
  glucose?: number;
  microalbumin?: number;
  troponin?: number;
};

export type Patient = {
  id: string;
  name: string;
  age?: number;
  gender?: string;
  condition?: string;
  primaryDiagnosis?: string;
  riskScore?: number; // existing demo score in data
  riskLevel?: string;
  riskTrend?: string;
  lastVitals?: string;
  nextAppt?: string;
  alerts?: number;
  vitalSigns?: Vitals;
  medications?: string[];
  recentLabs?: RecentLabs;
  admissionRisk?: number;
  location?: string;
  physician?: string;
};

export type FeatureVector = Record<string, number>;

export type Contribution = {
  feature: string;
  value: number; // feature value after scaling
  weight: number;
  contribution: number; // value * weight
  clinicianNote: string;
};

export type Prediction = {
  patientId: string;
  probability: number; // 0..1
  riskLevel: "low" |
  "medium" |
  "high" |
  "critical";
  topFactors: Contribution[];
  recommendedActions: string[];
};
