import Link from "next/link";

export const metadata = { title: "New Assessment" };
export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-semibold mb-4">New Assessment</h1>
      <p className="text-neutral-300 mb-6">Start a new patient risk assessment here.</p>
      <div className="flex gap-4">
        <Link className="text-blue-400 hover:text-blue-300" href="/risk-assessment/input">Manual input</Link>
        <Link className="text-blue-400 hover:text-blue-300" href="/risk-assessment/upload">Upload report</Link>
      </div>
    </main>
  );
}
