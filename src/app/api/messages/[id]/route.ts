import { NextResponse } from "next/server";
import { updateMessageTranslation } from "@/lib/api/messages";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const { translated_text } = await request.json();

    if (!translated_text) {
      return NextResponse.json(
        { error: "translated_text is required" },
        { status: 400 },
      );
    }

    const message = await updateMessageTranslation(id, translated_text);
    return NextResponse.json(message);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
