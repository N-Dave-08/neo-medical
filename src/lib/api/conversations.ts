import type {
  Conversation,
  CreateConversation,
} from "@/lib/schemas/conversation";
import { createClient } from "@/lib/supabase/server";

export async function createConversation(
  data: CreateConversation,
): Promise<Conversation> {
  const client = await createClient();

  const { data: conversation, error } = await client
    .from("conversations")
    .insert({
      doctor_language: data.doctor_language,
      patient_language: data.patient_language,
    })
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to create conversation: ${error.message}`);
  }

  return conversation;
}

export async function getConversation(id: string): Promise<Conversation> {
  const client = await createClient();

  const { data: conversation, error } = await client
    .from("conversations")
    .select()
    .eq("id", id)
    .single();

  if (error) {
    throw new Error(`Failed to fetch conversation: ${error.message}`);
  }

  return conversation;
}

export async function listConversations(): Promise<Conversation[]> {
  const client = await createClient();

  const { data: conversations, error } = await client
    .from("conversations")
    .select()
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Failed to list conversations: ${error.message}`);
  }

  return conversations || [];
}

export async function updateConversation(
  id: string,
  data: Partial<Pick<Conversation, "doctor_language" | "patient_language">>,
): Promise<Conversation> {
  const client = await createClient();

  const { data: conversation, error } = await client
    .from("conversations")
    .update(data)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to update conversation: ${error.message}`);
  }

  return conversation;
}
