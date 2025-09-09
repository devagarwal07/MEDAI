# Risk Model Training and Evaluation

This folder contains a simple training pipeline to fit a logistic regression model, compute metrics (AUROC, AUPRC, calibration, confusion matrix), and export artifacts the app consumes.

Artifacts are written to `public/model/`:
- `weights.json`: feature weights including `bias`
- `metrics.json`: evaluation summary

## Data
The script reads `public/data/patientData.json` and constructs weak labels from `riskLevel` (critical/high=1, else 0). It extracts features aligned with the app's `lib/model/features.ts` and applies the same normalization anchors.

## Setup with Conda (Windows PowerShell)
```powershell
# From repo root
conda env create -f modeling/environment.yml
conda activate welldoc
```

## Train and export (Conda)
```powershell
# From repo root
conda run -n welldoc python modeling/train_evaluate.py
```

## Setup with venv (alternative)
```powershell
# From repo root
python -m venv .venv
. .venv/Scripts/Activate.ps1
python -m pip install --upgrade pip
pip install -r modeling/requirements.txt
```

## Train and export (venv)
```powershell
# From repo root
python modeling/train_evaluate.py
```

On success, open the app and check:
- `/api/model/metrics` returns the saved metrics
- Patient and cohort pages will use updated `public/model/weights.json` automatically for risk predictions

## Notes
- This is a demo pipeline for prototyping; replace labels with real outcomes and add train/validation splits for robust estimates.
- You can version artifacts by copying files under `public/model/` with timestamps.