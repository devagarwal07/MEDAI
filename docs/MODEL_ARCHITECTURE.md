# Risk Prediction Engine — Architecture

This document explains the architecture, data flow, model design, explainability, training/evaluation, validation, and deployment of the risk prediction engine.

## 1) Overview
- Goal: Predict probability of clinical deterioration in the next 90 days for chronic care patients, with clear explanations for clinicians.
- Stack: Next.js (app router) for APIs + UI; TypeScript for feature extraction and inference; Python (scikit-learn) for training/evaluation; artifacts stored under `public/model/`.

Key folders/files:
- Inference
  - `lib/model/features.ts` — Feature extraction + normalization anchors
  - `lib/model/riskModel.ts` — Logistic model, weights loading, scoring, explainability
  - `app/api/risk/route.ts` — Risk prediction API (batch/one patient)
  - `app/api/risk/upload/route.ts` — Report upload → parse → validate → predict
  - `lib/ingest/reportParser.ts` — Parse JSON/CSV/TXT reports → Patient + validation
- Evaluation
  - `modeling/train_evaluate.py` — Train LogisticRegression, compute AUROC/AUPRC/calibration/CM, export artifacts
  - `public/model/weights.json` — Trained weights (including `bias`)
  - `public/model/metrics.json` — Persisted evaluation summary
- UI
  - `/patients`, `/patients/[id]` — Cohort and patient detail with local explanations
  - `/metrics` — AUROC, AUPRC, calibration, confusion matrix; global top factors
  - `/risk-assessment` — Dashboard; run on cohort patient
  - `/risk-assessment/input` — Manual patient entry form
  - `/risk-assessment/upload` — Upload a 30–90 day report for assessment

## 2) Data Input & Ingestion
Supported inputs:
- Existing cohort patients from `public/data/patientData.json`
- Manual entry form (`/risk-assessment/input`)
- Document upload (`/risk-assessment/upload`)

Upload parsing (in `lib/ingest/reportParser.ts`):
- JSON: expects keys like `age`, `vitalSigns`, `recentLabs`
- CSV: header-based mapping; uses the last row as the latest snapshot
- TXT: key:value lines, flexible key synonyms (e.g., `hr`/`heartRate`, `bp`/`bloodPressure`, `spo2`/`oxygenSat`)

Validation (`validatePatientData`):
- Checks plausible ranges for age, vitals (HR, RR, Temp, SpO2, BP) and labs (BNP, creatinine, sodium, hemoglobin, WBC, pCO2, pH, lactate, HbA1c, glucose, microalbumin, troponin)
- Returns `errors` (block prediction) and `warnings` (prediction allowed)
- API behavior: `/api/risk/upload` returns 400 with validation if invalid; otherwise includes validation alongside the prediction

## 3) Feature Engineering
Defined in `lib/model/features.ts` and aligned in the Python trainer.
- Features (z-scored with clinical anchors):
  - Demographics: `age`
  - Vitals: `hr`, `rr`, `temp`, `spo2`, `sbp`, `dbp` (parsed from `bloodPressure`)
  - Labs: `bnp`, `creatinine`, `sodium`, `hemoglobin`, `wbc`, `pco2`, `ph`, `lactate`, `hba1c`, `glucose`, `microalbumin`, `troponin`
- Bias term: `bias = 1`
- Normalization anchors: per-feature mean and scale chosen for interpretability; features ≈ (value - mean) / scale
- Missing values: imputed to 0 after normalization (i.e., “at anchor”)

## 4) Model Design
- Type: Logistic regression (linear + sigmoid) for interpretability and calibration-friendly behavior
- Weights source: `public/model/weights.json` (loaded and cached at runtime by `lib/model/riskModel.ts`); fallback to defaults if file missing
- Scoring: `z = Σ w_i * x_i + bias`; `prob = sigmoid(z)`
- Risk levels: low / medium / high / critical (by probability thresholds)
- Explainability:
  - Local: per-patient contributions = `w_i * x_i`; top factors shown with clinician notes
  - Global: top factors by absolute weight magnitude (shown on `/metrics`)
- Actions: simple rules based on risk level and top drivers produce a recommended action list for clinicians

## 5) APIs
- POST `/api/risk`
  - Body: `{ patients?: Patient[]; patientId?: string }`
  - Returns: `{ predictions: Prediction[] }`
  - If `patientId`, looks up in cohort; if `patients`, scores those; otherwise scores all demo patients
- GET `/api/risk`
  - Returns predictions for all demo patients
- POST `/api/risk/upload`
  - Multipart/form-data with `file`
  - Parses → validates → if valid predicts; response includes `{ patient, validation, prediction? }`
- POST `/api/metrics`
  - Body: `{ yTrue: number[], yProb: number[] }` → AUROC, AUPRC, calibration, confusion matrix
- GET `/api/model/metrics` | GET `/api/model/weights`
  - Serves persisted artifacts from `public/model/`

## 6) UI Integration
- `/patients` — displays cohort predictions with color-coded 90-day risk
- `/patients/[id]` — shows patient risk, top drivers, vitals/labs snapshot, and recommended actions
- `/metrics` — reads persisted metrics if available, else computes on-the-fly; draws calibration chart and lists confusion matrix
- `/risk-assessment` — header controls include:
  - Run Assessment (on selected cohort patient, inline result)
  - New Assessment → `/risk-assessment/input`
  - Upload Report → `/risk-assessment/upload`
- `/risk-assessment/input` — patient form → POST `/api/risk` → probability + local explanations
- `/risk-assessment/upload` — file upload → POST `/api/risk/upload` → validation + prediction

## 7) Training & Evaluation
- Trainer: `modeling/train_evaluate.py`
  - Builds dataset from `public/data/patientData.json` (demo labels derived from riskLevel; replace with true outcomes in production)
  - Fits `sklearn.linear_model.LogisticRegression(max_iter=1000)`
  - Computes AUROC, AUPRC, calibration bins, confusion matrix
  - Exports artifacts to `public/model/weights.json` and `public/model/metrics.json`
- Environments
  - Conda: `modeling/environment.yml` (Python 3.11, numpy, scikit-learn)
  - venv alternative: `modeling/requirements.txt`
- Commands (Windows PowerShell)
  - Create env: `conda env create -f modeling/environment.yml; conda activate welldoc`
  - Train: `conda run -n welldoc python modeling/train_evaluate.py` or `npm run train-model:conda`

## 8) Deployment
- Next.js route handlers (`runtime = 'nodejs'`) load weights/metrics from `/public/model/`
- No external services required; artifacts are local JSON files
- Predictions and metrics served over app routes; suitable for containerized deploys
- Versioning: copy artifacts with timestamps (e.g., `weights-YYYYMMDD.json`) if you want to track runs; update loader or add a selector UI as needed

## 9) Validation Contract (uploads)
- Errors (block prediction): missing all usable fields (no age, vitals, labs); non-numeric values in numeric fields
- Warnings (allow prediction): numeric but outside plausible ranges
- Response shape on invalid upload: `{ patient, validation: { errors: [...], warnings: [...] } }` with HTTP 400

## 10) Interfaces (simplified)
- Patient (subset):
  - `id: string`, `name?: string`, `age?: number`, `vitalSigns?: { heartRate?, bloodPressure?, oxygenSat?, temperature?, respiratoryRate? }`, `recentLabs?: { bnp?, creatinine?, sodium?, hemoglobin?, wbc?, pco2?, ph?, lactate?, hba1c?, glucose?, microalbumin?, troponin? }`
- Prediction:
  - `patientId`, `probability`, `riskLevel`, `topFactors: { feature, value, weight, contribution, clinicianNote }[]`, `recommendedActions: string[]`

## 11) Extensibility
- Models: swap in calibrated tree/boosting models (e.g., XGBoost/LightGBM) or sequence models for true 30–180 day temporal features
- Calibration: add isotonic or Platt scaling with held-out validation
- Thresholds: tune per cohort or objective (precision/recall trade-offs)
- Features: aggregate time-based trends (slopes, variability) when raw time series available
- Explainability: add SHAP for non-linear models; keep simple fallbacks

## 12) Edge Cases & Error Handling
- Missing/partial vitals or labs → safe defaults via anchors
- Malformed BP strings → ignored with warning
- Upload size/type checks on `/api/risk/upload`
- FS read failures for artifacts → fall back to default weights; metrics page will compute on-the-fly if persisted metrics missing

---
This architecture balances interpretability and deployability: a simple, explainable model with persisted artifacts, robust input pathways (manual, cohort, document upload), validation safeguards, and clear clinician-facing explanations.