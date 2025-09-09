import { NextRequest } from "next/server";
import { predictBatch, predictPatient } from "../../../lib/model/riskModel";
import { Patient } from "../../../lib/types";
import patientData from "../../../public/data/patientData.json" assert { type: "json" };

export const runtime = "nodejs";

type Body = {
  patients?: Patient[];
  patientId?: string;
};

export async function POST(req: NextRequest) {
  try {
    let body: Body = {} as any;
    try {
      body = (await req.json()) as Body;
    } catch {
      body = {} as any;
    }
    let patients: Patient[] = [];

    if (body.patients && Array.isArray(body.patients)) {
      patients = body.patients;
    } else if (body.patientId) {
      const list = (patientData as any)["PATIENT_COHORT_ENHANCED"] as Patient[];
      const found = list.find((p) => p.id === body.patientId);
      if (!found) {
        return new Response(JSON.stringify({ error: "Patient not found" }), { status: 404 });
      }
      patients = [found];
    } else {
      // default demo: score all
      patients = (patientData as any)["PATIENT_COHORT_ENHANCED"] as Patient[];
    }

    const predictions = patients.length === 1 ? [predictPatient(patients[0])] : predictBatch(patients);
    return new Response(JSON.stringify({ predictions }), { headers: { "Content-Type": "application/json" } });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e?.message || "Unknown error" }), { status: 500 });
  }
}

export async function GET() {
  try {
    const list = (patientData as any)["PATIENT_COHORT_ENHANCED"] as Patient[];
    const predictions = predictBatch(list);
    return new Response(JSON.stringify({ predictions }), { headers: { "Content-Type": "application/json" } });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e?.message || "Unknown error" }), { status: 500 });
  }
}
