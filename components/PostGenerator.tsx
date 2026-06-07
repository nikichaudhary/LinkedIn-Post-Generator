"use client";

import { useState } from "react";
import { GeneratedPost, Industry, Tone } from "@/lib/types";
import GeneratedPostCard from "./GeneratedPostCard";

const INDUSTRIES: Industry[] = [
  "Technology", "Marketing", "Finance", "Healthcare", "Education",
  "Real Estate", "Sales", "HR & Recruiting", "Entrepreneurship", "Design",
  "Legal", "Consulting",
];

const TONES: { value: Tone; label: string; desc: string }[] = [
  { value: "Professional",    label: "Professional",   desc: "Polished & credible" },
  { value: "Inspirational",   label: "Inspirational",  desc: "Uplifting & motivating" },
  { value: "Casual",          label: "Casual",         desc: "Friendly & approachable" },
  { value: "Thought Leader",  label: "Thought Leader", desc: "Opinionated & insightful" },
  { value: "Storytelling",    label: "Storytelling",   desc: "Narrative-driven" },
  { value: "Data-Driven",     label: "Data-Driven",    desc: "Stats & evidence-backed" },
  { value: "Bold",            label: "Bold",           desc: "Provocative & direct" },
];

export default function PostGenerator() {
  const [topic, setTopic] = useState("");
  const [industry, setIndustry] = useState<Industry>("Technology");
  const [tone, setTone] = useState<Tone>("Professional");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<GeneratedPost | null>(null);

  async function handleGenerate() {
    if (!topic.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, industry, tone }),
      });
      if (!res.ok) throw new Error("Generation failed");
      const data: GeneratedPost = await res.json();
      setResult(data);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Form */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
        {/* Topic */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Topic</label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. How AI is changing hiring in 2025"
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400"
            onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
          />
        </div>

        {/* Industry */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Industry</label>
          <select
            value={industry}
            onChange={(e) => setIndustry(e.target.value as Industry)}
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {INDUSTRIES.map((i) => (
              <option key={i} value={i}>{i}</option>
            ))}
          </select>
        </div>

        {/* Tone */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Tone</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
            {TONES.map((t) => (
              <button
                key={t.value}
                onClick={() => setTone(t.value)}
                className={`px-3 py-2.5 rounded-xl border text-left transition-all ${
                  tone === t.value
                    ? "border-blue-500 bg-blue-50 text-blue-700"
                    : "border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50"
                }`}
              >
                <div className="text-xs font-semibold">{t.label}</div>
                <div className="text-xs text-gray-400 mt-0.5">{t.desc}</div>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading || !topic.trim()}
          className="w-full py-3 rounded-xl bg-blue-600 text-white font-medium text-sm hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              Generating...
            </span>
          ) : "Generate Post"}
        </button>

        {error && <p className="text-sm text-red-500 text-center">{error}</p>}
      </div>

      {/* Result */}
      {result && (
        <GeneratedPostCard topic={topic} industry={industry} tone={tone} post={result} />
      )}
    </div>
  );
}
