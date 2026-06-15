"use client";

import { useState } from "react";
import { RESOURCES, CRISIS } from "./resources.js";

function CrisisBanner() {
  // Always rendered, no matter what the AI returns — the safety guardrail.
  return (
    <div className="rounded-xl border border-red-200 bg-red-50 p-4">
      <p className="text-sm font-semibold text-crisis">
        If you&apos;re in danger or thinking about harming yourself, you deserve help right now.
      </p>
      <p className="mt-1 text-xs text-red-700">{CRISIS.label}</p>
      <ul className="mt-2 space-y-1">
        {CRISIS.lines.map((l) => (
          <li key={l.name} className="text-sm">
            <a href={l.url} target="_blank" rel="noopener noreferrer" className="font-medium text-crisis underline">
              {l.name}
            </a>{" "}
            <span className="text-red-700">— {l.contact}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Home() {
  const [situation, setSituation] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);
    try {
      const r = await fetch("/api/help", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ situation }),
      });
      const data = await r.json();
      if (!r.ok) setError(data.error || "Something went wrong.");
      else setResult(data);
    } catch {
      setError("Couldn't reach the server. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-page px-5 py-12">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">PlainSpeak</h1>
        <p className="mt-2 text-slate-600">
          Tell me what you&apos;re going through, in your own words. I&apos;ll turn it into clear next
          steps and point you to real help in New Jersey.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-3">
        <textarea
          value={situation}
          onChange={(e) => setSituation(e.target.value)}
          rows={4}
          placeholder="e.g. I lost my job and I'm worried I can't make rent next month."
          className="w-full resize-none rounded-xl border border-slate-300 p-4 text-[15px] outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
        />
        <button
          type="submit"
          disabled={loading || !situation.trim()}
          className="rounded-xl bg-accent px-5 py-3 font-medium text-white transition-opacity disabled:opacity-40"
        >
          {loading ? "Thinking…" : "Show me what to do"}
        </button>
      </form>

      {error && (
        <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">{error}</p>
      )}

      {result && (
        <section className="mt-8 space-y-6">
          {result.summary && (
            <p className="text-lg font-medium text-ink">{result.summary}</p>
          )}

          {result.steps?.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
                This week
              </h2>
              <ol className="space-y-2">
                {result.steps.map((s, i) => (
                  <li key={i} className="flex gap-3 text-[15px]">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-sm font-semibold text-accent">
                      {i + 1}
                    </span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {result.categories?.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Real support you can reach today
              </h2>
              {result.categories.map((key) => {
                const cat = RESOURCES[key];
                if (!cat) return null;
                return (
                  <div key={key} className="rounded-xl border border-slate-200 bg-white p-5">
                    <h3 className="font-semibold">{cat.title}</h3>
                    <ul className="mt-2 space-y-1">
                      {cat.items.map((it) => (
                        <li key={it.name} className="text-sm">
                          <a href={it.url} target="_blank" rel="noopener noreferrer" className="font-medium text-accent underline">
                            {it.name}
                          </a>{" "}
                          <span className="text-slate-500">— {it.contact}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      <div className="mt-10">
        <CrisisBanner />
      </div>

      <footer className="mt-10 text-xs text-slate-400">
        PlainSpeak gives general guidance, not professional, legal, or medical advice. A human should
        always make the final call on important decisions.
      </footer>
    </main>
  );
}
