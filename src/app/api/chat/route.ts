import { buildAISystemPrompt } from "@/lib/indri-content";
import { getChatReply } from "@/lib/knowledge";
import OpenAI from "openai";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

type ChatMessage = { role: "user" | "assistant"; content: string };

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { messages?: ChatMessage[] };
    const messages = body.messages?.filter(
      (m) => m.role === "user" || m.role === "assistant"
    );

    if (!messages?.length) {
      return NextResponse.json({ error: "Messages required" }, { status: 400 });
    }

    const lastUser = [...messages].reverse().find((m) => m.role === "user");
    if (!lastUser) {
      return NextResponse.json({ error: "No user message" }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({
        reply: getChatReply(lastUser.content),
        source: "local",
      });
    }

    const openai = new OpenAI({ apiKey });
    const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

    const completion = await openai.chat.completions.create({
      model,
      temperature: 0.55,
      max_tokens: 600,
      messages: [
        { role: "system", content: buildAISystemPrompt() },
        ...messages.slice(-14).map((m) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        })),
      ],
    });

    const reply =
      completion.choices[0]?.message?.content?.trim() ||
      getChatReply(lastUser.content);

    return NextResponse.json({ reply, source: "openai" });
  } catch (error) {
    console.error("[chat]", error);
    return NextResponse.json({
      reply:
        "My apologies — I am momentarily unavailable. Please try again shortly, or explore our Store Locator and Expressions sections on this page.",
      source: "fallback",
    });
  }
}
