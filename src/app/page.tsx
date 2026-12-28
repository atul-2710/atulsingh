export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#020b1d] px-6 text-[#f4fbff]">
      <div className="w-full max-w-3xl space-y-6">
        <p className="font-mono text-xs uppercase tracking-widest text-[#7ff0ff]">
          ATUL Ecosystem / Public Identity
        </p>

        <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
          Atul Singh<span className="text-[#a3cbeb]">.</span>
        </h1>

        <p className="text-xl text-[#a3cbeb] sm:text-2xl">
          Learning. Building. Becoming.
        </p>

        <p className="max-w-lg leading-relaxed text-slate-400">
          A personal digital space for engineering,
          technology, ideas and continuous learning.
        </p>

        <div className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-4 py-2 font-mono text-xs text-slate-300">
          <span className="size-2 rounded-full bg-cyan-400" />
          v0.1.0 — Foundation Development
        </div>

        <div className="border-t border-slate-800 pt-6">
          <a
            href="https://github.com/atul-2710"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#a3cbeb] hover:underline"
          >
            GitHub ↗
          </a>
        </div>
      </div>
    </main>
  );
}