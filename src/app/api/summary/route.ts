import { NextResponse } from "next/server";
import OpenAI from "openai";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const bodySchema = z.object({
  conversationId: z.string().uuid(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { conversationId } = bodySchema.parse(body);

    const supabase = await createClient();

    const { data: conversation, error: convErr } = await supabase
      .from("conversations")
      .select("*")
      .eq("id", conversationId)
      .single();

    if (convErr) {
      throw new Error(convErr.message);
    }

    const { data: messages, error } = await supabase
      .from("messages")
      .select("id, original_text, translated_text, sender_role, created_at")
      .eq("conversation_id", conversationId)
      .order("created_at", { ascending: true });

    if (error) {
      throw new Error(error.message);
    }

    const openaiApiKey = process.env.OPENAI_API_KEY;
    if (!openaiApiKey) {
      throw new Error("Missing OPENAI_API_KEY environment variable");
    }

    const client = new OpenAI({ apiKey: openaiApiKey });

    const convoText = (messages || [])
      .map(
        (m: {
          translated_text?: string | null;
          original_text?: string;
          sender_role?: string;
        }) => {
          const text = m.translated_text || m.original_text || "";
          return `${(m.sender_role || "").toUpperCase()}: ${text}`;
        },
      )
      .join("\n");

    const systemMessage = `You are a concise clinical assistant. When given a doctor/patient conversation, extract structured clinical information. ALWAYS RETURN ONLY A SINGLE JSON OBJECT (no markdown, no explanatory text) with the exact keys: summary (string), symptoms (array of short phrases), medications (array), diagnoses (array), follow_ups (array). If a speaker used a non-English language, translate that content to English before extracting. Do NOT add facts that are not present.`;

    const example = `Example output JSON exactly like this schema:\n{\n  "summary": "Short one-paragraph summary.",\n  "symptoms": ["headache", "nausea"],\n  "medications": ["paracetamol"],\n  "diagnoses": ["tension headache"],\n  "follow_ups": ["Follow up in 3 days if no improvement"]\n}`;

    const userMessage = `Conversation languages: doctor_language=${conversation?.doctor_language || "en"}, patient_language=${conversation?.patient_language || "es"}\n\nConversation:\n\n${convoText}\n\nReturn the JSON object following the schema and example.`;

    const completion = await client.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: systemMessage },
        { role: "user", content: example },
        { role: "user", content: userMessage },
      ],
      max_tokens: 800,
      temperature: 0,
    });

    const content = completion.choices?.[0]?.message?.content?.trim();
    if (!content) {
      throw new Error("OpenAI did not return a summary");
    }

    // Try to extract a JSON object from the model output robustly.
    type SummaryResult = {
      summary?: string;
      symptoms?: string[];
      medications?: string[];
      diagnoses?: string[];
      follow_ups?: string[];
    };

    let parsed: SummaryResult | null = null;
    try {
      const firstBrace = content.indexOf("{");
      const lastBrace = content.lastIndexOf("}");
      const jsonText =
        firstBrace !== -1 && lastBrace !== -1
          ? content.slice(firstBrace, lastBrace + 1)
          : content;
      parsed = JSON.parse(jsonText) as SummaryResult;
    } catch (_e) {
      // Fallback: return the full text as the summary and empty arrays for others
      parsed = {
        summary: content,
        symptoms: [],
        medications: [],
        diagnoses: [],
        follow_ups: [],
      };
    }

    return NextResponse.json({ data: parsed });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
