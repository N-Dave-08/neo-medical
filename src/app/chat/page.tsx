"use client";

import { useEffect, useRef, useState } from "react";
import {
  useCreateConversation,
  useCreateMessage,
  useMessages,
} from "@/hooks/use-conversations";
import { useGenerateSummary } from "@/hooks/use-summary";
import { useUIStore } from "@/stores/ui-store";
import { MessageInput } from "./_components/message-input";
import { MessageList } from "./_components/message-list";
import { RoleSelector } from "./_components/role-selector";
import { SummaryModal } from "./_components/summary-modal";

export default function ChatPage() {
  const [conversationId, setConversationId] = useState<string | null>(null);
  const currentRole = useUIStore((s) => s.currentRole);
  const setCurrentRole = useUIStore((s) => s.setCurrentRole);
  const currentLanguage = useUIStore((s) => s.currentLanguage);
  const setCurrentLanguage = useUIStore((s) => s.setCurrentLanguage);
  const doctorLanguage = useUIStore((s) => s.doctorLanguage);
  const setDoctorLanguage = useUIStore((s) => s.setDoctorLanguage);
  const patientLanguage = useUIStore((s) => s.patientLanguage);
  const setPatientLanguage = useUIStore((s) => s.setPatientLanguage);
  const initializeRef = useRef(false);

  const createConversationMutation = useCreateConversation();
  const { data: messages = [], isLoading: messagesLoading } = useMessages(
    conversationId || "",
  );
  const createMessageMutation = useCreateMessage();
  const summaryMutation = useGenerateSummary();
  const summaryOpen = useUIStore((s) => s.summaryOpen);
  const summaryData = useUIStore((s) => s.summaryData);
  const setSummaryOpen = useUIStore((s) => s.setSummaryOpen);
  const setSummaryData = useUIStore((s) => s.setSummaryData);

  // Initialize conversation on mount
  useEffect(() => {
    if (!conversationId && !initializeRef.current) {
      initializeRef.current = true;
      createConversationMutation.mutate({
        doctor_language: doctorLanguage,
        patient_language: patientLanguage,
      });
    }
  }, [
    conversationId,
    createConversationMutation.mutate,
    doctorLanguage,
    patientLanguage,
  ]);

  useEffect(() => {
    if (createConversationMutation.data && !conversationId) {
      setConversationId(createConversationMutation.data.id);
    }
  }, [createConversationMutation.data, conversationId]);

  const handleSendMessage = (text: string) => {
    if (!conversationId) return;

    createMessageMutation.mutate({
      conversation_id: conversationId,
      sender_role: currentRole,
      sender_language: currentLanguage,
      original_text: text,
    });
  };

  const handleRoleChange = (role: "doctor" | "patient") => {
    setCurrentRole(role);
  };

  const handleLanguageChange = (language: string) => {
    setCurrentLanguage(language);
  };

  return (
    <div className="flex h-screen flex-col bg-white dark:bg-slate-950">
      <RoleSelector
        onRoleChange={handleRoleChange}
        onLanguageChange={handleLanguageChange}
        currentRole={currentRole}
        currentLanguage={currentLanguage}
        doctorLanguage={doctorLanguage}
        patientLanguage={patientLanguage}
        setDoctorLanguage={setDoctorLanguage}
        setPatientLanguage={setPatientLanguage}
        conversationId={conversationId}
        onGenerateSummary={async () => {
          if (!conversationId) return;
          try {
            const res = await summaryMutation.mutateAsync(conversationId);
            setSummaryData(res);
            setSummaryOpen(true);
          } catch (err) {
            // eslint-disable-next-line no-console
            console.error("Summary generation failed", err);
          }
        }}
        isSummaryLoading={summaryMutation.isPending}
      />

      <MessageList
        messages={messages}
        isLoading={
          messagesLoading ||
          createConversationMutation.isPending ||
          createMessageMutation.isPending
        }
      />

      <MessageInput
        onSend={handleSendMessage}
        isLoading={createMessageMutation.isPending}
        disabled={!conversationId}
      />

      <SummaryModal
        open={summaryOpen}
        onClose={() => setSummaryOpen(false)}
        data={summaryData}
      />
    </div>
  );
}
