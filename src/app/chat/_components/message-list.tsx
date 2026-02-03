"use client";

import { useEffect, useRef } from "react";
import type { Message } from "@/lib/schemas/conversation";
import { MessageItem } from "./message-item";

interface MessageListProps {
  messages: Message[];
  isLoading?: boolean;
}

export function MessageList({ messages, isLoading }: MessageListProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <div className="flex-1 overflow-y-auto bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      {messages.length === 0 && !isLoading && (
        <div className="flex h-full items-center justify-center">
          <p className="text-center text-slate-500">
            Start a conversation between Doctor and Patient
          </p>
        </div>
      )}

      {messages.length > 0 && (
        <div className="flex flex-col gap-2 py-4">
          {messages.map((message) => (
            <MessageItem key={message.id} message={message} />
          ))}
        </div>
      )}

      {isLoading && (
        <div className="flex items-center justify-center py-4">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-slate-400 dark:border-slate-700 dark:border-t-slate-500" />
        </div>
      )}

      <div ref={scrollRef} />
    </div>
  );
}
