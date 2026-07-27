import { createServerFn } from "@tanstack/react-start";
import { generateText } from "ai";
import { z } from "zod";
import { createGoogleGenerativeAI } from "@ai-sdk/google";

const MessageSchema = z.object({
  role: z.enum(["user", "assistant", "system"]),
  content: z.string(),
});

const ChatInput = z.object({
  messages: z.array(MessageSchema).min(1),
});

const SYSTEM_PROMPT = `You are CellApp's friendly landing-page concierge. CellApp is a premium, innovative mobile app that helps people organize their daily life in one clean place — notes, tasks, quick capture, and smart reminders. Keep replies short (1-3 sentences), warm, confident, and helpful. If asked what CellApp is, describe it. If asked about features, mention capture, organize, reminders, and cross-device sync. If asked about pricing or download, invite them to check the menu. Never invent specific numbers or dates.`;

export const chatWithCellApp = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => ChatInput.parse(data))
  .handler(async ({ data }) => {
    const key = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    if (!key) throw new Error("Missing GOOGLE_GENERATIVE_AI_API_KEY");
    const google = createGoogleGenerativeAI({ apiKey: key });
    const { text } = await generateText({
      model: google("gemini-2.5-flash"),
      system: SYSTEM_PROMPT,
      messages: data.messages.filter((m) => m.role !== "system"),
    });
    return { reply: text };
  });