import { NextResponse } from "next/server";
import { z } from "zod";
import { updateConversation } from "@/lib/api/conversations";

const bodySchema = z.object({
  doctor_language: z.string().optional(),
  patient_language: z.string().optional(),
});

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    const body = await request.json();
    const data = bodySchema.parse(body);

    const updated = await updateConversation(params.id, data);

    return NextResponse.json(updated);
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
