import { redirect } from "next/navigation";

export const metadata = { title: "Patient Details" };
export default function Page() {
  // Route alias: forward to patients list
  redirect("/patients");
}
