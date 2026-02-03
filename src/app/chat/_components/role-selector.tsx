"use client";

import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface RoleSelectorProps {
  onRoleChange: (role: "doctor" | "patient") => void;
  onLanguageChange: (language: string) => void;
  currentRole: "doctor" | "patient";
  currentLanguage: string;
  doctorLanguage: string;
  patientLanguage: string;
  setDoctorLanguage?: (lang: string) => void;
  setPatientLanguage?: (lang: string) => void;
  conversationId?: string | null;
  onGenerateSummary?: () => Promise<void>;
  isSummaryLoading?: boolean;
}

export function RoleSelector({
  onRoleChange,
  onLanguageChange,
  currentRole,
  currentLanguage,
  doctorLanguage,
  patientLanguage,
  setDoctorLanguage,
  setPatientLanguage,
  conversationId,
  onGenerateSummary,
  isSummaryLoading = false,
}: RoleSelectorProps) {
  const languages = [
    { code: "en", label: "English" },
    { code: "es", label: "Spanish" },
    { code: "fr", label: "French" },
    { code: "pt", label: "Portuguese" },
    { code: "zh", label: "Chinese" },
  ];

  async function updateServerLanguages(
    docLang: string | undefined,
    patLang: string | undefined,
  ) {
    if (!conversationId) return;

    try {
      await fetch(`/api/conversations/${conversationId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          doctor_language: docLang,
          patient_language: patLang,
        }),
      });
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("Failed to update conversation languages", err);
    }
  }
  return (
    <div className="border-b border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-4">
        <div className="flex gap-2">
          <Button
            type="button"
            onClick={() => {
              onRoleChange("doctor");
              onLanguageChange(doctorLanguage);
            }}
            variant={currentRole === "doctor" ? "primary" : "default"}
          >
            Doctor ({doctorLanguage.toUpperCase()})
          </Button>
          <Button
            type="button"
            onClick={() => {
              onRoleChange("patient");
              onLanguageChange(patientLanguage);
            }}
            variant={currentRole === "patient" ? "primary" : "default"}
          >
            Patient ({patientLanguage.toUpperCase()})
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="doctor-language" className="text-xs">
            Doctor language
          </label>
          <select
            value={doctorLanguage}
            id="doctor-language"
            onChange={(e) => {
              setDoctorLanguage?.(e.target.value);
              updateServerLanguages(e.target.value, undefined);
            }}
            className="rounded-md border px-2 py-1 text-sm"
          >
            {languages.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label}
              </option>
            ))}
          </select>

          <label htmlFor="patient-language" className="text-xs">
            Patient language
          </label>
          <select
            id="patient-language"
            value={patientLanguage}
            onChange={(e) => {
              setPatientLanguage?.(e.target.value);
              updateServerLanguages(undefined, e.target.value);
            }}
            className="rounded-md border px-2 py-1 text-sm"
          >
            {languages.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500">
            Current: {currentRole} ({currentLanguage.toUpperCase()})
          </span>
          {onGenerateSummary && (
            <Button
              type="button"
              onClick={onGenerateSummary}
              disabled={isSummaryLoading}
              className="gap-2"
            >
              {isSummaryLoading && <Loader2 className="size-4 animate-spin" />}
              {isSummaryLoading ? "Generating..." : "Generate Summary"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
