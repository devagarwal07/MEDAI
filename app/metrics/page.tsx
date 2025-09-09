"use client";
import React, { useEffect, useMemo, useState } from "react";
import Layout from "../components/layout/Layout";
import { fetchRiskForAll } from "../../lib/riskClient";
import patientData from "../../public/data/patientData.json" assert { type: "json" };
import { Patient, Prediction } from "../../lib/types";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ComposedChart, Line } from "recharts";

export default function MetricsPage() {
  const patients = (patientData as any)["PATIENT_COHORT_ENHANCED"] as Patient[];
  const [preds, setPreds] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [metrics, setMetrics] = useState<any>(null);
  const [weights, setWeights] = useState<Record<string, number> | null>(null);

  // Construct proxy labels from demo data: treat existing riskLevel critical/high as positive
  const yTrue = useMemo(() => patients.map((p) => (p.riskLevel === "critical" || p.riskLevel === "high" ? 1 : 0)), [patients]);

  useEffect(() => {
    const run = async () => {
      setLoading(true);
      setError(null);
      let persistedOk = false;
      try {
        // Prefer persisted metrics from the dedicated route
        const persisted = await fetch("/api/model/metrics");
        if (persisted.ok) {
          const data = await persisted.json();
          setMetrics(data);
          persistedOk = true;
        }
      } catch {
        // ignore network/parsing errors and try fallback
      }

      // Fetch weights (for global factors)
      try {
        const w = await fetch("/api/model/weights");
        if (w.ok) setWeights(await w.json());
      } catch {
        // ignore
      }

      // Fallback: compute metrics on the fly only if no persisted metrics
      if (!persistedOk) {
        try {
          const predictions = await fetchRiskForAll();
          setPreds(predictions);
          const yProb = patients.map((p) => predictions.find((q) => q.patientId === p.id)?.probability ?? 0);
          const res = await fetch("/api/metrics", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ yTrue, yProb }),
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data?.error || "Failed to compute metrics");
          setMetrics(data);
        } catch (e: any) {
          setError(String(e?.message || e));
        }
      }
      setLoading(false);
    };
    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [yTrue]);

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6">
        <div className="max-w-5xl mx-auto space-y-6">
          <h1 className="text-2xl font-bold">Model Evaluation (demo)</h1>
          <p className="text-slate-400 text-sm">AUROC, AUPRC, calibration, and confusion matrix computed on demo labels.</p>

          {loading && <div>Loading metrics…</div>}
          {error && <div className="text-red-400">{error}</div>}

          {metrics && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="bg-slate-800/60 border border-slate-700/30 rounded-2xl p-6">
                <h2 className="font-semibold mb-3">Summary</h2>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-slate-400">AUROC</span><span className="font-bold">{metrics.auroc.toFixed(3)}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">AUPRC</span><span className="font-bold">{metrics.auprc.toFixed(3)}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">TP</span><span className="font-bold">{metrics.confusionMatrix.tp}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">TN</span><span className="font-bold">{metrics.confusionMatrix.tn}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">FP</span><span className="font-bold">{metrics.confusionMatrix.fp}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">FN</span><span className="font-bold">{metrics.confusionMatrix.fn}</span></div>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="bg-slate-800/60 border border-slate-700/30 rounded-2xl p-6">
                <h2 className="font-semibold mb-3">Calibration</h2>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={metrics.calibration}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey={(d: any) => `${Math.round(d.bin[0] * 100)}-${Math.round(d.bin[1] * 100)}%`} stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="eventRate" name="Observed" fill="#60A5FA" />
                      <Line type="monotone" dataKey="meanProb" name="Predicted" stroke="#10B981" />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
              {weights && (
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="bg-slate-800/60 border border-slate-700/30 rounded-2xl p-6 md:col-span-2">
                  <h2 className="font-semibold mb-3">Global top factors</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                    {Object.entries(weights)
                      .filter(([k]) => k !== "bias")
                      .sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))
                      .slice(0, 8)
                      .map(([k, v]) => (
                        <div key={k} className="bg-slate-700/40 rounded-lg p-3 flex items-center justify-between">
                          <span className="text-slate-300">{k}</span>
                          <span className="font-bold" style={{ color: v >= 0 ? "#F97316" : "#10B981" }}>{v.toFixed(2)}</span>
                        </div>
                      ))}
                  </div>
                </motion.div>
              )}
            </div>
          )}

          {!metrics && !loading && !error && (
            <div className="text-sm text-slate-400">
              No persisted metrics found. Train the model to generate <code className="px-1 py-0.5 bg-slate-800 rounded">public/model/metrics.json</code> or refresh to compute ad-hoc.
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
