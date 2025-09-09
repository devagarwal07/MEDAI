"use client";
import React, { useEffect, useState } from "react";

export default function Page() {
  const [weights, setWeights] = useState<Record<string, number> | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/model/weights");
        if (!res.ok) throw new Error("weights.json not available");
        setWeights(await res.json());
      } catch (e: any) {
        setError(e?.message || String(e));
      }
    })();
  }, []);

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-3xl font-semibold mb-4">Feature Analysis</h1>
      <p className="text-neutral-300 mb-6">Global importance based on model weights.</p>
      {error && <div className="text-red-400 mb-4">{error}</div>}
      {weights ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
          {Object.entries(weights)
            .filter(([k]) => k !== "bias")
            .sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))
            .slice(0, 12)
            .map(([k, v]) => (
              <div key={k} className="bg-slate-800/60 border border-slate-700/30 rounded-lg p-3 flex items-center justify-between">
                <span className="text-slate-300">{k}</span>
                <span className="font-bold" style={{ color: v >= 0 ? "#F97316" : "#10B981" }}>{v.toFixed(2)}</span>
              </div>
            ))}
        </div>
      ) : (
        !error && <div className="text-neutral-400">Loading weights…</div>
      )}
    </main>
  );
}
