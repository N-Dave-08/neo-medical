import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  Conversation,
  CreateConversation,
  CreateMessage,
  Message,
} from "@/lib/schemas/conversation";

const QUERY_KEYS = {
  conversations: {
    all: ["conversations"] as const,
    list: () => [...QUERY_KEYS.conversations.all, "list"] as const,
    detail: (id: string) => [...QUERY_KEYS.conversations.all, id] as const,
  },
  messages: {
    all: ["messages"] as const,
    list: (conversationId: string) =>
      [...QUERY_KEYS.messages.all, conversationId] as const,
  },
};

export function useCreateConversation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateConversation): Promise<Conversation> => {
      const response = await fetch("/api/conversations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to create conversation");
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.conversations.list(),
      });
    },
  });
}

export function useConversations() {
  return useQuery({
    queryKey: QUERY_KEYS.conversations.list(),
    queryFn: async (): Promise<Conversation[]> => {
      const response = await fetch("/api/conversations");

      if (!response.ok) {
        throw new Error("Failed to fetch conversations");
      }

      return response.json();
    },
  });
}

export function useMessages(conversationId: string) {
  return useQuery({
    queryKey: QUERY_KEYS.messages.list(conversationId),
    queryFn: async (): Promise<Message[]> => {
      const response = await fetch(
        `/api/messages?conversation_id=${conversationId}`,
      );

      if (!response.ok) {
        throw new Error("Failed to fetch messages");
      }

      return response.json();
    },
    enabled: !!conversationId,
  });
}

export function useCreateMessage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateMessage): Promise<Message> => {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to create message");
      }

      return response.json();
    },
    onSuccess: async (message) => {
      // ensure the newly created message appears immediately
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.messages.list(message.conversation_id),
      });

      try {
        const res = await fetch("/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messageId: message.id }),
        });

        if (res.ok) {
          // refetch messages so translated_text is picked up immediately
          queryClient.invalidateQueries({
            queryKey: QUERY_KEYS.messages.list(message.conversation_id),
          });
        } else {
          // eslint-disable-next-line no-console
          console.error(
            "Translation endpoint returned error",
            await res.text(),
          );
        }
      } catch (err) {
        // swallow errors so UI isn't blocked by translation failures
        // eslint-disable-next-line no-console
        console.error("Translation request failed", err);
      }
    },
  });
}

export function useUpdateMessageTranslation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: {
      messageId: string;
      translatedText: string;
    }): Promise<Message> => {
      const response = await fetch(`/api/messages/${params.messageId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ translated_text: params.translatedText }),
      });

      if (!response.ok) {
        throw new Error("Failed to update message");
      }

      return response.json();
    },
    onSuccess: (message) => {
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.messages.list(message.conversation_id),
      });
    },
  });
}
