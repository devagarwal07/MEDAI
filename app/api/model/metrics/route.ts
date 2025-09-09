import fs from "fs";
import path from "path";

export const runtime = "nodejs";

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
