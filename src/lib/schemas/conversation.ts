import { z } from "zod";

export const conversationSchema = z.object({
  id: z.string().uuid(),
  doctor_language: z.string().default("en"),
  patient_language: z.string().default("es"),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
});

export const messageSchema = z.object({
  id: z.string().uuid(),
  conversation_id: z.string().uuid(),
  sender_role: z.enum(["doctor", "patient"]),
  sender_language: z.string(),
  original_text: z.string(),
  translated_text: z.string().nullable(),
  created_at: z.string().datetime(),
});

export const createConversationSchema = z.object({
  doctor_language: z.string().default("en"),
  patient_language: z.string().default("es"),
});

export const createMessageSchema = z.object({
  conversation_id: z.string().uuid(),
  sender_role: z.enum(["doctor", "patient"]),
  sender_language: z.string(),
  original_text: z.string().min(1, "Message cannot be empty"),
});

export type Conversation = z.infer<typeof conversationSchema>;
export type Message = z.infer<typeof messageSchema>;
export type CreateConversation = z.infer<typeof createConversationSchema>;
export type CreateMessage = z.infer<typeof createMessageSchema>;
