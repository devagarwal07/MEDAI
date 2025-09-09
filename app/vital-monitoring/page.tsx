import Link from "next/link";

export const metadata = { title: "Vital Monitoring" };
export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-semibold mb-4">Vital Monitoring</h1>
      <p className="text-neutral-300 mb-6">Continuous vitals monitoring information coming soon.</p>
      <Link className="text-blue-400 hover:text-blue-300" href="/">Go home</Link>
    </main>
  );
}
