import Link from "next/link";

export const metadata = { title: "For Research Centers" };
export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-semibold mb-4">For Research Centers</h1>
      <p className="text-neutral-300 mb-6">Tailored overview for research centers coming soon.</p>
      <Link className="text-blue-400 hover:text-blue-300" href="/">Go home</Link>
    </main>
  );
}
