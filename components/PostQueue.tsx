"use client";

import { useEffect, useState } from "react";
import { ScheduledPost } from "@/lib/types";
import { getQueue, removeFromQueue } from "@/lib/storage";
import Link from "next/link";

export default function PostQueue() {
  const [queue, setQueue] = useState<ScheduledPost[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    setQueue(getQueue());
  }, []);

  function handleDelete(id: string) {
    removeFromQueue(id);
    setQueue(getQueue());
  }

  function formatDate(iso: string) {
    return new Date(iso).toLocaleString("en-US", {
      weekday: "short", month: "short", day: "numeric",
      hour: "numeric", minute: "2-digit",
    });
  }

  function isUpcoming(iso: string) {
    return new Date(iso) > new Date();
  }

  if (queue.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 text-center">
        <p className="text-gray-400 text-sm">No scheduled posts yet.</p>
        <Link href="/" className="mt-3 inline-block text-sm text-blue-600 hover:underline">
          Generate one now
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {queue.map((post) => (
        <div key={post.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className={`inline-block w-2 h-2 rounded-full flex-shrink-0 ${isUpcoming(post.scheduledFor) ? "bg-green-400" : "bg-gray-300"}`} />
                <span className="text-xs text-gray-400">{formatDate(post.scheduledFor)}</span>
              </div>
              <p className="text-sm font-medium text-gray-900 truncate">{post.topic}</p>
              <p className="text-xs text-gray-400 mt-0.5">{post.industry} · {post.tone}</p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => setExpanded(expanded === post.id ? null : post.id)}
                className="text-xs text-gray-500 hover:text-gray-700 border border-gray-200 rounded-lg px-3 py-1.5 transition-colors"
              >
                {expanded === post.id ? "Hide" : "View"}
              </button>
              <button
                onClick={() => handleDelete(post.id)}
                className="text-xs text-red-500 hover:text-red-700 border border-red-100 hover:border-red-200 rounded-lg px-3 py-1.5 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>

          {expanded === post.id && (
            <div className="px-5 pb-5 border-t border-gray-50 pt-4 space-y-3">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">Hook</span>
                <p className="mt-1 text-sm font-semibold text-gray-900">{post.generated.hook}</p>
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Body</span>
                <p className="mt-1 text-sm text-gray-600 whitespace-pre-line leading-relaxed">{post.generated.body}</p>
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-green-600">CTA</span>
                <p className="mt-1 text-sm text-gray-600">{post.generated.cta}</p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {post.generated.hashtags.map((tag) => (
                  <span key={tag} className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded-full">#{tag}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
