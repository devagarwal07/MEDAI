import { NextRequest } from "next/server";
import fs from "fs";
import path from "path";

export const runtime = "nodejs";

type MetricsBody = {
  yTrue: number[]; // 0/1 labels
  yProb: number[]; // 0..1 probabilities
  thresholds?: number[]; // optional
};

function aucRoc(yTrue: number[], yProb: number[]): number {
  const pairs = yProb.map((p, i) => ({ p, y: yTrue[i] })).sort((a, b) => b.p - a.p);
  let tp = 0, fp = 0;
  const P = yTrue.reduce((s, y) => s + (y === 1 ? 1 : 0), 0);
  const N = yTrue.length - P;
  let prevP = -Infinity;
  let auc = 0, fprev = 0, tprev = 0;
  for (const { p, y } of pairs) {
    if (p !== prevP) {
      const fpr = N ? fp / N : 0;
      const tpr = P ? tp / P : 0;
      auc += (fpr - fprev) * (tpr + tprev) / 2; // trapezoid
      fprev = fpr; tprev = tpr; prevP = p;
    }
    if (y === 1) tp++; else fp++;
  }
  const fpr = N ? fp / N : 0;
  const tpr = P ? tp / P : 0;
  auc += (fpr - fprev) * (tpr + tprev) / 2;
  return Math.max(0, Math.min(1, auc));
}

function aucPr(yTrue: number[], yProb: number[]): number {
  const pairs = yProb.map((p, i) => ({ p, y: yTrue[i] })).sort((a, b) => b.p - a.p);
  let tp = 0, fp = 0;
  const P = yTrue.reduce((s, y) => s + (y === 1 ? 1 : 0), 0);
  let prevP = -Infinity;
  let area = 0, prevR = 0, prevPrec = 1; // start at recall 0, precision 1
  for (const { p, y } of pairs) {
    if (p !== prevP) {
      const recall = P ? tp / P : 0;
      const precision = (tp + fp) ? tp / (tp + fp) : 1;
      area += (recall - prevR) * ((precision + prevPrec) / 2);
      prevR = recall; prevPrec = precision; prevP = p;
    }
    if (y === 1) tp++; else fp++;
  }
  const recall = P ? tp / P : 0;
  const precision = (tp + fp) ? tp / (tp + fp) : 1;
  area += (recall - prevR) * ((precision + prevPrec) / 2);
  return Math.max(0, Math.min(1, area));
}

function calibrationBins(yTrue: number[], yProb: number[], bins = 10) {
  const result: { bin: [number, number]; meanProb: number; eventRate: number; n: number }[] = [];
  for (let i = 0; i < bins; i++) {
    const lo = i / bins, hi = (i + 1) / bins;
    const idx = yProb.map((p, j) => ({ p, j })).filter(x => x.p >= lo && x.p < hi).map(x => x.j);
    const n = idx.length;
    const meanProb = n ? idx.reduce((s, j) => s + yProb[j], 0) / n : 0;
    const eventRate = n ? idx.reduce((s, j) => s + (yTrue[j] === 1 ? 1 : 0), 0) / n : 0;
    result.push({ bin: [lo, hi], meanProb, eventRate, n });
  }
  return result;
}

function confusionMatrix(yTrue: number[], yProb: number[], thr = 0.5) {
  let tp = 0, tn = 0, fp = 0, fn = 0;
  for (let i = 0; i < yTrue.length; i++) {
    const y = yTrue[i];
    const yhat = yProb[i] >= thr ? 1 : 0;
    if (y === 1 && yhat === 1) tp++;
    else if (y === 0 && yhat === 0) tn++;
    else if (y === 0 && yhat === 1) fp++;
    else fn++;
  }
  return { tp, tn, fp, fn };
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as MetricsBody;
    const { yTrue, yProb } = body;
    if (!Array.isArray(yTrue) || !Array.isArray(yProb) || yTrue.length !== yProb.length || yTrue.length === 0) {
      return new Response(JSON.stringify({ error: "Provide equal-length yTrue and yProb arrays" }), { status: 400 });
    }
    const auroc = aucRoc(yTrue, yProb);
    const auprc = aucPr(yTrue, yProb);
    const calib = calibrationBins(yTrue, yProb, 10);
    const cm = confusionMatrix(yTrue, yProb, 0.5);
    return new Response(JSON.stringify({ auroc, auprc, calibration: calib, confusionMatrix: cm }), { headers: { "Content-Type": "application/json" } });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e?.message || "Unknown error" }), { status: 500 });
  }
}

// Serve persisted metrics if available (mirrors /api/model/metrics)
export async function GET() {
  try {
    const p = path.join(process.cwd(), "public", "model", "metrics.json");
    if (!fs.existsSync(p)) {
      return new Response(JSON.stringify({ error: "metrics.json not found" }), { status: 404 });
    }
    const raw = fs.readFileSync(p, "utf-8");
    const data = JSON.parse(raw);
    return new Response(JSON.stringify(data), { headers: { "Content-Type": "application/json" } });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e?.message || "Unknown error" }), { status: 500 });
  }
}
