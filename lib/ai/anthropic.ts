import Anthropic from "@anthropic-ai/sdk";

export function getAnthropicClient(): Anthropic | null {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return null;
  return new Anthropic({ apiKey });
}

export function getAnthropicModel(): string {
  return process.env.ANTHROPIC_MODEL ?? "claude-3-5-sonnet-latest";
}

export interface AiFlagItem {
  type: "FLAGS" | "CHALLENGES" | "GROUNDS IT IN DATA";
  passage: string;
  title: string;
  feedback: string;
  whereToCheck?: string;
}
