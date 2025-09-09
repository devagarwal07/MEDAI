import Link from "next/link";

export const metadata = { title: "Clinical Tools" };
export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-semibold mb-4">Clinical Tools</h1>
      <p className="text-neutral-300 mb-6">Quick links to tools referenced in the navbar.</p>
      <ul className="space-y-3 text-blue-400">
        <li><Link className="hover:text-blue-300" href="/vitals-monitor">Vital Signs Monitor</Link></li>
        <li><Link className="hover:text-blue-300" href="/lab-results">Lab Results Integration</Link></li>
        <li><Link className="hover:text-blue-300" href="/team-communication">Care Team Communication</Link></li>
      </ul>
    </main>
  );
}
