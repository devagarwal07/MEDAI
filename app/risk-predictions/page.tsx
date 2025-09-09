import { redirect } from "next/navigation";

export const metadata = { title: "Risk Predictions" };
export default function Page() {
  // Route alias: forward to the risk assessment dashboard
  redirect("/risk-assessment");
}
