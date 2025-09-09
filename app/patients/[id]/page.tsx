"use client";
import React, { useEffect, useMemo, useState } from "react";
import Layout from "../../components/layout/Layout";
import { fetchRiskForPatient, riskColor } from "../../../lib/riskClient";
import patientData from "../../../public/data/patientData.json" assert { type: "json" };
import { Prediction, Patient } from "../../../lib/types";
import { motion } from "framer-motion";
import { AlertTriangle, Stethoscope, TrendingUp } from "lucide-react";
import { use } from "react";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function PatientDetail({ params }: PageProps) {
  const { id: rawId } = use(params);
  const id = decodeURIComponent(rawId);
  const patients = (patientData as any)["PATIENT_COHORT_ENHANCED"] as Patient[];
  const patient = patients.find((p) => p.id === id);
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchRiskForPatient(id)
      .then((pred) => {
        if (mounted) setPrediction(pred);
      })
      .catch((e) => setError(String(e?.message || e)))
      .finally(() => setLoading(false));
    return () => {
      mounted = false;
    };
  }, [id]);

  if (!patient) {
    return <div className="p-6 text-white">Patient not found</div>;
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">{patient.name}</h1>
              <p className="text-slate-400 text-sm">
                {patient.id} • {patient.primaryDiagnosis}
              </p>
            </div>
            {prediction && (
              <div
                className="px-4 py-2 rounded-xl border"
                style={{
                  borderColor: `${riskColor(prediction.riskLevel)}50`,
                  backgroundColor: `${riskColor(prediction.riskLevel)}15`,
                }}
              >
                <div className="text-sm">90-day risk</div>
                <div
                  className="text-xl font-bold"
                  style={{ color: riskColor(prediction.riskLevel) }}
                >
                  {(prediction.probability * 100).toFixed(1)}% (
                  {prediction.riskLevel})
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-800/60 border border-slate-700/30 rounded-2xl p-6"
              >
                <h2 className="font-semibold mb-4">Top drivers</h2>
                {loading && <div>Loading...</div>}
                {error && <div className="text-red-400">{error}</div>}
                {!loading && prediction && (
                  <div className="space-y-3">
                    {prediction.topFactors.map((f) => (
                      <div
                        key={f.feature}
                        className="flex items-center justify-between p-3 rounded-lg bg-slate-700/40"
                      >
                        <div>
                          <div className="font-medium">{f.feature}</div>
                          <div className="text-xs text-slate-400">
                            {f.clinicianNote}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-slate-300">
                            w={f.weight.toFixed(2)} • x={f.value.toFixed(2)}
                          </div>
                          <div
                            className="font-bold"
                            style={{
                              color:
                                f.contribution >= 0 ? "#F97316" : "#10B981",
                            }}
                          >
                            {f.contribution.toFixed(2)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-800/60 border border-slate-700/30 rounded-2xl p-6"
              >
                <h2 className="font-semibold mb-3">Vitals & Labs (latest)</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                  {patient.vitalSigns &&
                    Object.entries(patient.vitalSigns).map(([k, v]) => (
                      <div key={k} className="bg-slate-700/30 rounded-lg p-3">
                        <div className="text-slate-400">{k}</div>
                        <div className="font-bold">{String(v)}</div>
                      </div>
                    ))}
                  {patient.recentLabs &&
                    Object.entries(patient.recentLabs).map(([k, v]) =>
                      typeof v === "number" ? (
                        <div key={k} className="bg-slate-700/30 rounded-lg p-3">
                          <div className="text-slate-400">{k}</div>
                          <div className="font-bold">{v}</div>
                        </div>
                      ) : null
                    )}
                </div>
              </motion.div>
            </div>

            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-800/60 border border-slate-700/30 rounded-2xl p-6"
              >
                <h2 className="font-semibold mb-3 flex items-center gap-2">
                  <Stethoscope className="w-4 h-4" /> Recommended next actions
                </h2>
                <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
                  {prediction?.recommendedActions.map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-800/60 border border-slate-700/30 rounded-2xl p-6"
              >
                <h2 className="font-semibold mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" /> Alerts
                </h2>
                <div className="text-sm text-slate-300">
                  Active alerts: {patient.alerts ?? 0}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
