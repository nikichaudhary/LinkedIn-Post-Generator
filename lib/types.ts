export type Tone =
  | "Professional"
  | "Inspirational"
  | "Casual"
  | "Thought Leader"
  | "Storytelling"
  | "Data-Driven"
  | "Bold";

export type Industry =
  | "Technology"
  | "Marketing"
  | "Finance"
  | "Healthcare"
  | "Education"
  | "Real Estate"
  | "Sales"
  | "HR & Recruiting"
  | "Entrepreneurship"
  | "Design"
  | "Legal"
  | "Consulting";

export interface GenerateRequest {
  topic: string;
  industry: Industry;
  tone: Tone;
}

export interface GeneratedPost {
  hook: string;
  body: string;
  hashtags: string[];
  cta: string;
}

export interface ScheduledPost {
  id: string;
  topic: string;
  industry: Industry;
  tone: Tone;
  generated: GeneratedPost;
  scheduledFor: string; // ISO date string
  createdAt: string;
}
