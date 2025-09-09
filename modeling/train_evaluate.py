import json
import os
from datetime import datetime
from typing import Dict, Any, List

import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score, average_precision_score, confusion_matrix


ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_PATH = os.path.join(ROOT, "public", "data", "patientData.json")
OUT_DIR = os.path.join(ROOT, "public", "model")


ANCHORS = {
    "age": (60.0, 20.0),
    "hr": (75.0, 15.0),
    "rr": (16.0, 4.0),
    "temp": (36.8, 0.7),
    "spo2": (97.0, 2.0),
    "sbp": (125.0, 15.0),
    "dbp": (80.0, 10.0),
    "bnp": (100.0, 100.0),
    "creatinine": (1.0, 0.5),
    "sodium": (138.0, 3.0),
    "hemoglobin": (13.5, 1.5),
    "wbc": (9.0, 3.0),
    "pco2": (40.0, 5.0),
    "ph": (7.4, 0.05),
    "lactate": (1.5, 0.7),
    "hba1c": (7.0, 1.0),
    "glucose": (110.0, 30.0),
    "microalbumin": (30.0, 30.0),
    "troponin": (0.01, 0.02),
}


def parse_bp(bp: str):
    if not isinstance(bp, str):
        return None, None
    import re
    m = re.search(r"(\d{2,3})\s*/\s*(\d{2,3})", bp)
    if not m:
        return None, None
    return float(m.group(1)), float(m.group(2))


FEATURES = [
    "age",
    "hr",
    "rr",
    "temp",
    "spo2",
    "sbp",
    "dbp",
    "bnp",
    "creatinine",
    "sodium",
    "hemoglobin",
    "wbc",
    "pco2",
    "ph",
    "lactate",
    "hba1c",
    "glucose",
    "microalbumin",
    "troponin",
]


def extract_features(p: Dict[str, Any]) -> Dict[str, float]:
    v = p.get("vitalSigns") or {}
    labs = p.get("recentLabs") or {}
    sbp, dbp = parse_bp(v.get("bloodPressure"))
    raw = {
        "age": p.get("age"),
        "hr": v.get("heartRate"),
        "rr": v.get("respiratoryRate"),
        "temp": v.get("temperature"),
        "spo2": v.get("oxygenSat"),
        "sbp": sbp,
        "dbp": dbp,
        "bnp": labs.get("bnp"),
        "creatinine": labs.get("creatinine"),
        "sodium": labs.get("sodium"),
        "hemoglobin": labs.get("hemoglobin"),
        "wbc": labs.get("wbc"),
        "pco2": labs.get("pco2"),
        "ph": labs.get("ph"),
        "lactate": labs.get("lactate"),
        "hba1c": labs.get("hba1c"),
        "glucose": labs.get("glucose"),
        "microalbumin": labs.get("microalbumin"),
        "troponin": labs.get("troponin"),
    }
    # normalize
    out = {}
    for k, v in raw.items():
        if v is None:
            continue
        mean, scale = ANCHORS.get(k, (0.0, 1.0))
        try:
            out[k] = (float(v) - mean) / scale
        except Exception:
            pass
    return out


def build_dataset(data: Dict[str, Any]):
    patients = data.get("PATIENT_COHORT_ENHANCED", [])
    X: List[List[float]] = []
    y: List[int] = []
    kept_ids: List[str] = []
    for p in patients:
        feats = extract_features(p)
        row = []
        missing = False
        for f in FEATURES:
            if f in feats:
                row.append(feats[f])
            else:
                row.append(0.0)  # simple impute
        # Construct weak labels from riskLevel for demo
        level = (p.get("riskLevel") or "").lower()
        label = 1 if level in ("critical", "high") else 0
        X.append(row)
        y.append(label)
        kept_ids.append(p.get("id", ""))
    return np.array(X, dtype=float), np.array(y, dtype=int), kept_ids


def main():
    with open(DATA_PATH, "r", encoding="utf-8") as f:
        data = json.load(f)
    X, y, _ = build_dataset(data)
    if len(X) == 0:
        raise RuntimeError("No data found to train")

    # Train simple L2-regularized logistic regression
    clf = LogisticRegression(max_iter=1000)
    clf.fit(X, y)
    probs = clf.predict_proba(X)[:, 1]

    auroc = float(roc_auc_score(y, probs))
    auprc = float(average_precision_score(y, probs))
    tn, fp, fn, tp = confusion_matrix(y, probs >= 0.5).ravel()

    # Calibration bins
    bins = 10
    calib = []
    for i in range(bins):
        lo, hi = i / bins, (i + 1) / bins
        m = (probs >= lo) & (probs < hi)
        n = int(m.sum())
        meanProb = float(probs[m].mean()) if n > 0 else 0.0
        eventRate = float(y[m].mean()) if n > 0 else 0.0
        calib.append({"bin": [lo, hi], "meanProb": meanProb, "eventRate": eventRate, "n": n})

    # Export weights aligned with FEATURES (including bias)
    weights: Dict[str, float] = {"bias": float(clf.intercept_[0])}
    for i, f in enumerate(FEATURES):
        weights[f] = float(clf.coef_[0, i])

    os.makedirs(OUT_DIR, exist_ok=True)
    with open(os.path.join(OUT_DIR, "weights.json"), "w", encoding="utf-8") as f:
        json.dump(weights, f, indent=2)

    metrics = {
        "auroc": auroc,
        "auprc": auprc,
        "calibration": calib,
        "confusionMatrix": {"tp": int(tp), "tn": int(tn), "fp": int(fp), "fn": int(fn)},
        "updatedAt": datetime.utcnow().isoformat() + "Z",
    }
    with open(os.path.join(OUT_DIR, "metrics.json"), "w", encoding="utf-8") as f:
        json.dump(metrics, f, indent=2)

    print("Saved:", os.path.join(OUT_DIR, "weights.json"))
    print("Saved:", os.path.join(OUT_DIR, "metrics.json"))


if __name__ == "__main__":
    main()
