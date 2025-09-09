"use client";
import React, { useEffect, useMemo, useState } from "react";
import Layout from "../components/layout/Layout";
import { fetchRiskForAll, riskColor } from "../../lib/riskClient";
import patientData from "../../public/data/patientData.json" assert { type: "json" };
import { Prediction, Patient } from "../../lib/types";
import { motion } from "framer-motion";
import { Activity, AlertTriangle, Eye } from "lucide-react";

export default function PatientsPage() {
  const patients = (patientData as any)["PATIENT_COHORT_ENHANCED"] as Patient[];
  const [preds, setPreds] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetchRiskForAll()
      .then(setPreds)
      .catch((e) => setError(String(e?.message || e)))
      .finally(() => setLoading(false));
  }, []);

  const byId = useMemo(() => Object.fromEntries(preds.map((p) => [p.patientId, p])), [preds]);

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold">Patient Risk Cohort</h1>
            <div className="text-sm text-slate-400">Demo dataset • {patients.length} patients</div>
          </div>

          {loading && (
            <div className="flex items-center gap-2 text-slate-300"><Activity className="w-4 h-4" /> Computing risk…</div>
          )}
          {error && (
            <div className="text-red-400 flex items-center gap-2"><AlertTriangle className="w-4 h-4" /> {error}</div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {patients.map((p) => {
              const pred = byId[p.id];
              const probPct = pred ? (pred.probability * 100).toFixed(1) : "--";
              const color = pred ? riskColor(pred.riskLevel) : "#64748b";
              return (
                <motion.div key={p.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="bg-slate-800/60 border border-slate-700/30 rounded-2xl p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="font-semibold">{p.name}</div>
                      <div className="text-xs text-slate-400">{p.id}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs">90-day risk</div>
                      <div className="text-xl font-bold" style={{ color }}>{probPct}% {pred && `(${pred.riskLevel})`}</div>
                    </div>
                  </div>
                  <div className="text-sm text-slate-300 mb-3">{p.primaryDiagnosis}</div>
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-slate-400">Alerts: {p.alerts ?? 0}</div>
                    <a href={`/patients/${encodeURIComponent(p.id)}`} className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm">
                      <Eye className="w-4 h-4" />
                      Details
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </Layout>
  );
}
