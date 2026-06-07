import { ScheduledPost } from "./types";

const KEY = "linkedin_queue";

export function getQueue(): ScheduledPost[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function addToQueue(post: ScheduledPost): void {
  const queue = getQueue();
  queue.push(post);
  queue.sort((a, b) => new Date(a.scheduledFor).getTime() - new Date(b.scheduledFor).getTime());
  localStorage.setItem(KEY, JSON.stringify(queue));
}

export function removeFromQueue(id: string): void {
  const queue = getQueue().filter((p) => p.id !== id);
  localStorage.setItem(KEY, JSON.stringify(queue));
}
