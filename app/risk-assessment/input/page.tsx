"use client";
import React, { useState } from "react";
import Layout from "../../components/layout/Layout";
import { riskColor } from "../../../lib/riskClient";

type Vitals = {
  heartRate?: number;
  bloodPressure?: string;
  oxygenSat?: number;
  temperature?: number;
  respiratoryRate?: number;
};

type RecentLabs = Partial<Record<string, number>>;

type Patient = {
  id: string;
  name: string;
  age?: number;
  gender?: string;
  condition?: string;
  primaryDiagnosis?: string;
  vitalSigns?: Vitals;
  recentLabs?: RecentLabs;
};

export default function ManualRiskInputPage() {
  const [patient, setPatient] = useState<Patient>({
    id: "CUSTOM-" + Date.now(),
    name: "Custom Patient",
    age: 60,
    vitalSigns: {
      heartRate: 80,
      bloodPressure: "120/80",
      oxygenSat: 97,
      temperature: 36.8,
      respiratoryRate: 16,
    },
    recentLabs: {},
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/risk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ patients: [patient] }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Risk API failed");
      setResult(data.predictions?.[0] ?? null);
    } catch (e: any) {
      setError(String(e?.message || e));
    } finally {
      setLoading(false);
    }
  }

  const labKeys = [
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
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">Manual Risk Assessment</h1>
            <a href="/risk-assessment" className="text-sm text-blue-400 hover:text-blue-300">Back to dashboard</a>
          </div>

          <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-800/60 border border-slate-700/30 rounded-2xl p-5">
            <div className="md:col-span-3">
              <h2 className="font-semibold mb-2">Patient basics</h2>
            </div>
            <div>
              <div className="text-slate-400 text-sm">Patient ID</div>
              <input className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2" value={patient.id} onChange={(e) => setPatient({ ...patient, id: e.target.value })} />
            </div>
            <div>
              <div className="text-slate-400 text-sm">Name</div>
              <input className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2" value={patient.name} onChange={(e) => setPatient({ ...patient, name: e.target.value })} />
            </div>
            <div>
              <div className="text-slate-400 text-sm">Age</div>
              <input type="number" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2" value={patient.age ?? 0} onChange={(e) => setPatient({ ...patient, age: Number(e.target.value) })} />
            </div>
            <div className="md:col-span-3">
              <h2 className="font-semibold mt-2 mb-2">Vitals</h2>
            </div>
            <div>
              <div className="text-slate-400 text-sm">Heart Rate</div>
              <input type="number" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2" value={patient.vitalSigns?.heartRate ?? 0} onChange={(e) => setPatient({ ...patient, vitalSigns: { ...(patient.vitalSigns || {}), heartRate: Number(e.target.value) } })} />
            </div>
            <div>
              <div className="text-slate-400 text-sm">Blood Pressure (e.g. 120/80)</div>
              <input className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2" value={patient.vitalSigns?.bloodPressure || ""} onChange={(e) => setPatient({ ...patient, vitalSigns: { ...(patient.vitalSigns || {}), bloodPressure: e.target.value } })} />
            </div>
            <div>
              <div className="text-slate-400 text-sm">Oxygen Saturation</div>
              <input type="number" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2" value={patient.vitalSigns?.oxygenSat ?? 97} onChange={(e) => setPatient({ ...patient, vitalSigns: { ...(patient.vitalSigns || {}), oxygenSat: Number(e.target.value) } })} />
            </div>
            <div>
              <div className="text-slate-400 text-sm">Temperature (°C)</div>
              <input type="number" step="0.1" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2" value={patient.vitalSigns?.temperature ?? 36.8} onChange={(e) => setPatient({ ...patient, vitalSigns: { ...(patient.vitalSigns || {}), temperature: Number(e.target.value) } })} />
            </div>
            <div>
              <div className="text-slate-400 text-sm">Respiratory Rate</div>
              <input type="number" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2" value={patient.vitalSigns?.respiratoryRate ?? 16} onChange={(e) => setPatient({ ...patient, vitalSigns: { ...(patient.vitalSigns || {}), respiratoryRate: Number(e.target.value) } })} />
            </div>
            <div className="md:col-span-3">
              <h2 className="font-semibold mt-2 mb-2">Labs (optional)</h2>
            </div>
            {labKeys.map((k) => (
              <div key={k}>
                <div className="text-slate-400 text-sm">{k}</div>
                <input
                  type="number"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2"
                  value={
                    (patient.recentLabs && (patient.recentLabs as any)[k] !== undefined)
                      ? Number((patient.recentLabs as any)[k])
                      : ("" as any)
                  }
                  onChange={(e) =>
                    setPatient({
                      ...patient,
                      recentLabs: {
                        ...(patient.recentLabs || {}),
                        [k]: e.target.value === "" ? undefined : Number(e.target.value),
                      },
                    })
                  }
                />
              </div>
            ))}

            <div className="md:col-span-3">
              <button type="submit" disabled={loading} className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg ${loading ? 'bg-slate-600' : 'bg-blue-600 hover:bg-blue-700'}`}>
                {loading ? "Assessing…" : "Run Assessment"}
              </button>
            </div>
          </form>

          {error && <div className="text-red-400">{error}</div>}

          {result && (
            <div className="bg-slate-800/60 border border-slate-700/30 rounded-2xl p-5">
              <h2 className="font-semibold mb-2">Prediction</h2>
              <div className="text-sm text-slate-400">90-day risk</div>
              <div className="text-2xl font-bold" style={{ color: riskColor(result.riskLevel) }}>
                {(result.probability * 100).toFixed(1)}% ({result.riskLevel})
              </div>
              <div className="mt-4">
                <div className="text-sm text-slate-300 mb-2">Top drivers</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {result.topFactors.slice(0, 6).map((f: any) => (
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
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
