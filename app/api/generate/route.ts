import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { GenerateRequest } from "@/lib/types";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: NextRequest) {
  const { topic, industry, tone }: GenerateRequest = await req.json();

  if (!topic || !industry || !tone) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const prompt = `You are an expert LinkedIn content creator. Generate a high-performing LinkedIn post for the following:

Topic: ${topic}
Industry: ${industry}
Tone: ${tone}

Return ONLY valid JSON (no markdown, no code blocks) with this exact structure:
{
  "hook": "A single punchy opening line that stops the scroll (max 15 words)",
  "body": "The full post body (150-250 words). Use short paragraphs. Include a personal insight or story angle. Use line breaks for readability.",
  "hashtags": ["hashtag1", "hashtag2", "hashtag3", "hashtag4", "hashtag5"],
  "cta": "A clear, specific call to action (1-2 sentences, ends with a question or invitation to engage)"
}

Rules:
- The hook must be bold and curiosity-inducing, matching the ${tone} tone
- Hashtags should be relevant to ${industry} and the topic, no # symbol in the array
- The body should feel human and authentic, not robotic
- CTA should invite comments or shares`;

  try {
    const message = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 1024,
      messages: [{ role: "user", content: prompt }],
    });

    const text = (message.content[0] as { type: string; text: string }).text.trim();
    const cleaned = text.replace(/^```json\n?/, "").replace(/\n?```$/, "").trim();
    const parsed = JSON.parse(cleaned);

    return NextResponse.json(parsed);
  } catch (err: unknown) {
    console.error(err);
    const status = (err as { status?: number })?.status;
    if (status === 429) {
      return NextResponse.json({ error: "Rate limit hit — wait a few seconds and try again." }, { status: 429 });
    }
    return NextResponse.json({ error: "Failed to generate post. Check your API key." }, { status: 500 });
  }
}
