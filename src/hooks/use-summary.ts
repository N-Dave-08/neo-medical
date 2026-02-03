import { useMutation } from "@tanstack/react-query";

type SummaryResult = {
  summary?: string;
  symptoms?: string[];
  medications?: string[];
  diagnoses?: string[];
  follow_ups?: string[];
};

export function useGenerateSummary() {
  return useMutation({
    mutationFn: async (conversationId: string): Promise<SummaryResult> => {
      const res = await fetch("/api/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ conversationId }),
      });

      if (!res.ok) {
        throw new Error("Failed to generate summary");
      }

      const json = await res.json();
      return json.data as SummaryResult;
    },
  });
}
