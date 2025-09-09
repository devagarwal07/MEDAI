"use client";
import React, { useState } from "react";
import Layout from "../../components/layout/Layout";
import { riskColor } from "../../../lib/riskClient";

export default function UploadAssessmentPage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [validation, setValidation] = useState<any>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/risk/upload", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) {
        setValidation(data?.validation || null);
        throw new Error(data?.error || data?.validation?.errors?.[0]?.message || "Upload failed");
      }
      setResult(data);
      setValidation(data?.validation || null);
    } catch (e: any) {
      setError(String(e?.message || e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">Upload Report for Assessment</h1>
            <a href="/risk-assessment" className="text-sm text-blue-400 hover:text-blue-300">Back to dashboard</a>
          </div>

          <form onSubmit={onSubmit} className="bg-slate-800/60 border border-slate-700/30 rounded-2xl p-5 space-y-4">
            <input type="file" accept=".json,.csv,.txt" onChange={(e) => setFile(e.target.files?.[0] || null)} className="block w-full text-sm" />
            <button type="submit" disabled={!file || loading} className={`px-4 py-2 rounded-lg ${loading ? 'bg-slate-600' : 'bg-blue-600 hover:bg-blue-700'}`}>
              {loading ? "Evaluating…" : "Evaluate"}
            </button>
          </form>

          {error && <div className="text-red-400">{error}</div>}

          {validation && (validation.errors?.length > 0 || validation.warnings?.length > 0) && (
            <div className="bg-slate-800/60 border border-slate-700/30 rounded-2xl p-5 space-y-3">
              <h2 className="font-semibold">Validation</h2>
              {validation.errors?.length > 0 && (
                <div>
                  <div className="text-red-400 text-sm mb-2">Errors</div>
                  <ul className="list-disc list-inside text-sm text-red-300">
                    {validation.errors.map((e: any, i: number) => (
                      <li key={i}>{e.field}: {e.message}</li>
                    ))}
                  </ul>
                </div>
              )}
              {validation.warnings?.length > 0 && (
                <div>
                  <div className="text-yellow-400 text-sm mb-2">Warnings</div>
                  <ul className="list-disc list-inside text-sm text-yellow-300">
                    {validation.warnings.map((w: any, i: number) => (
                      <li key={i}>{w.field}: {w.message}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {result && (
            <div className="bg-slate-800/60 border border-slate-700/30 rounded-2xl p-5 space-y-3">
              <h2 className="font-semibold">Prediction</h2>
              <div className="text-sm text-slate-400">90-day risk</div>
              <div className="text-2xl font-bold" style={{ color: riskColor(result.prediction?.riskLevel) }}>
                {(result.prediction?.probability * 100).toFixed(1)}% ({result.prediction?.riskLevel})
              </div>
              <div className="text-sm text-slate-300">Top drivers</div>
              <div className="space-y-2">
                {result.prediction?.topFactors?.slice(0, 6).map((f: any) => (
                  <div key={f.feature} className="flex items-center justify-between p-2 rounded bg-slate-700/40">
                    <div>
                      <div className="font-medium">{f.feature}</div>
                      <div className="text-xs text-slate-400">{f.clinicianNote}</div>
                    </div>
                    <div className="text-right text-sm" style={{ color: f.contribution >= 0 ? '#F97316' : '#10B981' }}>{f.contribution.toFixed(2)}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
