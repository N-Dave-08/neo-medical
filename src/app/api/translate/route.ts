import { NextResponse } from "next/server";
import OpenAI from "openai";
import { z } from "zod";
import { updateMessageTranslation } from "@/lib/api/messages";
import { createClient } from "@/lib/supabase/server";

const bodySchema = z.object({
  messageId: z.string().uuid(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { messageId } = bodySchema.parse(body);

    const supabase = await createClient();

    // fetch message and conversation
    const { data: message, error: msgErr } = await supabase
      .from("messages")
      .select("*, conversations(*)")
      .eq("id", messageId)
      .single();

    if (msgErr || !message) {
      throw new Error(msgErr?.message || "Message not found");
    }

    const conversation = message.conversations;
    if (!conversation) {
      throw new Error("Conversation not found for message");
    }

    const targetLanguage =
      message.sender_role === "doctor"
        ? conversation.patient_language
        : conversation.doctor_language;

    const openaiApiKey = process.env.OPENAI_API_KEY;
    if (!openaiApiKey) {
      throw new Error("Missing OPENAI_API_KEY environment variable");
    }

    const client = new OpenAI({ apiKey: openaiApiKey });

    const prompt = `Translate the following medical message into ${targetLanguage}.
Preserve clinical accuracy, do not add or remove information, and return only the translated text.\n\nText:\n${message.original_text}`;

    const completion = await client.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 1000,
    });

    const translated = completion.choices?.[0]?.message?.content?.trim();

    if (!translated) {
      throw new Error("OpenAI did not return a translation");
    }

    const updated = await updateMessageTranslation(messageId, translated);

    return NextResponse.json(updated);
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
