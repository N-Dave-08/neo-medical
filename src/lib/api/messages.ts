import type { CreateMessage, Message } from "@/lib/schemas/conversation";
import { createClient } from "@/lib/supabase/server";

export async function createMessage(data: CreateMessage): Promise<Message> {
  const client = await createClient();

  const { data: message, error } = await client
    .from("messages")
    .insert({
      conversation_id: data.conversation_id,
      sender_role: data.sender_role,
      sender_language: data.sender_language,
      original_text: data.original_text,
      translated_text: null,
    })
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to create message: ${error.message}`);
  }

  return message;
}

export async function updateMessageTranslation(
  messageId: string,
  translatedText: string,
): Promise<Message> {
  const client = await createClient();

  const { data: message, error } = await client
    .from("messages")
    .update({ translated_text: translatedText })
    .eq("id", messageId)
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to update message: ${error.message}`);
  }

  return message;
}

export async function getConversationMessages(
  conversationId: string,
): Promise<Message[]> {
  const client = await createClient();

  const { data: messages, error } = await client
    .from("messages")
    .select()
    .eq("conversation_id", conversationId)
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(`Failed to fetch messages: ${error.message}`);
  }

  return messages || [];
}

export async function searchMessages(
  conversationId: string,
  query: string,
): Promise<Message[]> {
  const client = await createClient();

  const { data: messages, error } = await client
    .from("messages")
    .select()
    .eq("conversation_id", conversationId)
    .or(`original_text.ilike.%${query}%,translated_text.ilike.%${query}%`)
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(`Failed to search messages: ${error.message}`);
  }

  return messages || [];
}
