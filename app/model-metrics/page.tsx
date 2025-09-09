import { redirect } from "next/navigation";

export const metadata = { title: "Model Metrics" };
export default function Page() {
  // Route alias: forward to the main metrics page
  redirect("/metrics");
}
