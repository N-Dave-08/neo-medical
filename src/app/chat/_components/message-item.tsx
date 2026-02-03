"use client";

import { MessageCircle, Stethoscope } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { Message } from "@/lib/schemas/conversation";
import { cn } from "@/lib/utils";

interface MessageItemProps {
  message: Message;
}

export function MessageItem({ message }: MessageItemProps) {
  const isDoctor = message.sender_role === "doctor";
  const timestamp = new Date(message.created_at).toLocaleTimeString();

  return (
    <div
      className={cn(
        "flex w-full gap-3 px-4 py-3",
        isDoctor ? "justify-end" : "justify-start",
      )}
    >
      {!isDoctor && (
        <div className="mt-1 flex-shrink-0">
          <MessageCircle className="size-5" />
        </div>
      )}

      <Card className="max-w-xs">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold">
            {isDoctor ? "Doctor" : "Patient"}
          </span>
          <span className="text-xs opacity-75">{message.sender_language}</span>
        </div>

        <p className="break-words text-sm mt-1">{message.original_text}</p>

        {message.translated_text && (
          <div className="border-t border-current/10 pt-2 mt-2">
            <p className="text-xs opacity-75">Translation:</p>
            <p className="text-xs italic">{message.translated_text}</p>
          </div>
        )}

        <span className="mt-1 text-xs opacity-60 block">{timestamp}</span>
      </Card>

      {isDoctor && (
        <div className="mt-1 flex-shrink-0">
          <Stethoscope className="size-5" />
        </div>
      )}
    </div>
  );
}
