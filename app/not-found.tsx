import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-ink px-5">
      <div className="text-center">
        <p className="font-display text-[clamp(5rem,18vw,10rem)] uppercase leading-none tracking-tight text-white">
          4<span className="text-accent">0</span>4
        </p>
        <p className="mt-4 text-sm font-semibold uppercase tracking-[0.3em] text-zinc-400">
          Page Not Found
        </p>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-zinc-500">
          The page you are looking for doesn&apos;t exist or may have moved.
        </p>
        <Link
          href="/"
          className="mt-10 inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-accent-hover hover:shadow-[0_0_32px_rgba(37,99,235,0.45)]"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
