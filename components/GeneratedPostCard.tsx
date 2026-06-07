"use client";

import { useState } from "react";
import { GeneratedPost, Industry, Tone } from "@/lib/types";
import ScheduleModal from "./ScheduleModal";

interface Props {
  topic: string;
  industry: Industry;
  tone: Tone;
  post: GeneratedPost;
}

export default function GeneratedPostCard({ topic, industry, tone, post }: Props) {
  const [copied, setCopied] = useState(false);
  const [showSchedule, setShowSchedule] = useState(false);
  const [scheduled, setScheduled] = useState(false);

  const fullPost = `${post.hook}\n\n${post.body}\n\n${post.cta}\n\n${post.hashtags.map((h) => `#${h}`).join(" ")}`;

  function handleCopy() {
    navigator.clipboard.writeText(fullPost);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-4">
          <h2 className="text-white font-semibold text-base">Generated Post</h2>
          <p className="text-blue-100 text-xs mt-0.5">{industry} · {tone}</p>
        </div>

        <div className="p-6 space-y-5">
          {/* Hook */}
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">Hook</span>
            <p className="mt-1 text-gray-900 font-semibold text-base leading-snug">{post.hook}</p>
          </div>

          {/* Body */}
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Post Body</span>
            <p className="mt-1 text-gray-700 text-sm leading-relaxed whitespace-pre-line">{post.body}</p>
          </div>

          {/* CTA */}
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-green-600">Call to Action</span>
            <p className="mt-1 text-gray-700 text-sm leading-relaxed">{post.cta}</p>
          </div>

          {/* Hashtags */}
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Hashtags</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {post.hashtags.map((tag) => (
                <span key={tag} className="bg-blue-50 text-blue-700 text-xs font-medium px-2.5 py-1 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="px-6 pb-6 flex gap-3">
          <button
            onClick={handleCopy}
            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            {copied ? "Copied!" : "Copy Post"}
          </button>
          <button
            onClick={() => setShowSchedule(true)}
            className="flex-1 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            {scheduled ? "Scheduled!" : "Schedule Post"}
          </button>
        </div>
      </div>

      {showSchedule && (
        <ScheduleModal
          topic={topic}
          industry={industry}
          tone={tone}
          post={post}
          onClose={() => setShowSchedule(false)}
          onScheduled={() => setScheduled(true)}
        />
      )}
    </>
  );
}
