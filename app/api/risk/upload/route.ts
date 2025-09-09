import { NextRequest } from "next/server";
import { parseReportToPatient, validatePatientData } from "../../../../lib/ingest/reportParser";
import { predictPatient } from "../../../../lib/model/riskModel";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") || "";
    if (!contentType.includes("multipart/form-data")) {
      return new Response(JSON.stringify({ error: "Use multipart/form-data" }), { status: 400 });
    }
    const form = await req.formData();
    const file = form.get("file");
    if (!file || !(file as any).arrayBuffer) {
      return new Response(JSON.stringify({ error: "Missing file field 'file'" }), { status: 400 });
    }
    const arrayBuffer = await (file as any).arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const filename = (file as any).name || "report";
    const patient = await parseReportToPatient(buffer, filename);
    const validation = validatePatientData(patient);
    if (!validation.valid) {
      return new Response(JSON.stringify({ patient, validation }), { status: 400, headers: { "Content-Type": "application/json" } });
    }
    const pred = predictPatient(patient);
    return new Response(JSON.stringify({ prediction: pred, patient, validation }), { headers: { "Content-Type": "application/json" } });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e?.message || "Unknown error" }), { status: 500 });
  }
}
