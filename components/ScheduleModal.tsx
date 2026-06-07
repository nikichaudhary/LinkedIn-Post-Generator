"use client";

import { useState } from "react";
import { GeneratedPost, Industry, ScheduledPost, Tone } from "@/lib/types";
import { addToQueue } from "@/lib/storage";

interface Props {
  topic: string;
  industry: Industry;
  tone: Tone;
  post: GeneratedPost;
  onClose: () => void;
  onScheduled: () => void;
}

export default function ScheduleModal({ topic, industry, tone, post, onClose, onScheduled }: Props) {
  const now = new Date();
  now.setMinutes(now.getMinutes() + 30);
  const defaultDate = now.toISOString().slice(0, 16);

  const [scheduledFor, setScheduledFor] = useState(defaultDate);

  function handleSchedule() {
    const scheduled: ScheduledPost = {
      id: crypto.randomUUID(),
      topic,
      industry,
      tone,
      generated: post,
      scheduledFor: new Date(scheduledFor).toISOString(),
      createdAt: new Date().toISOString(),
    };
    addToQueue(scheduled);
    onScheduled();
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-1">Schedule Post</h2>
        <p className="text-sm text-gray-500 mb-5">Pick when you want this post to go live.</p>

        <label className="block text-sm font-medium text-gray-700 mb-1">Date & Time</label>
        <input
          type="datetime-local"
          value={scheduledFor}
          onChange={(e) => setScheduledFor(e.target.value)}
          min={new Date().toISOString().slice(0, 16)}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div className="mt-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSchedule}
            className="flex-1 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Schedule
          </button>
        </div>
      </div>
    </div>
  );
}
