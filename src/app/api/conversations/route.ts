import { NextResponse } from "next/server";
import { createConversation, listConversations } from "@/lib/api/conversations";
import { createConversationSchema } from "@/lib/schemas/conversation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validated = createConversationSchema.parse(body);
    const conversation = await createConversation(validated);
    return NextResponse.json(conversation, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function GET() {
  try {
    const conversations = await listConversations();
    return NextResponse.json(conversations);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
