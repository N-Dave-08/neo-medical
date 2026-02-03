import { NextResponse } from "next/server";
import { createMessage, getConversationMessages } from "@/lib/api/messages";
import { createMessageSchema } from "@/lib/schemas/conversation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validated = createMessageSchema.parse(body);
    const message = await createMessage(validated);
    return NextResponse.json(message, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const conversationId = url.searchParams.get("conversation_id");

    if (!conversationId) {
      return NextResponse.json(
        { error: "conversation_id is required" },
        { status: 400 },
      );
    }

    const messages = await getConversationMessages(conversationId);
    return NextResponse.json(messages);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
