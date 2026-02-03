import { create } from "zustand";

type UIState = {
  doctorLanguage: string;
  patientLanguage: string;
  currentRole: "doctor" | "patient";
  currentLanguage: string;
  summaryOpen: boolean;
  summaryData: SummaryResult | null;
  setDoctorLanguage: (lang: string) => void;
  setPatientLanguage: (lang: string) => void;
  setCurrentRole: (r: "doctor" | "patient") => void;
  setCurrentLanguage: (lang: string) => void;
  setSummaryOpen: (open: boolean) => void;
  setSummaryData: (d: SummaryResult | null) => void;
};

type SummaryResult = {
  summary?: string;
  symptoms?: string[];
  medications?: string[];
  diagnoses?: string[];
  follow_ups?: string[];
};

export const useUIStore = create<UIState>((set) => ({
  doctorLanguage: "en",
  patientLanguage: "es",
  currentRole: "doctor",
  currentLanguage: "en",
  summaryOpen: false,
  summaryData: null,
  setDoctorLanguage: (lang) => set({ doctorLanguage: lang }),
  setPatientLanguage: (lang) => set({ patientLanguage: lang }),
  setCurrentRole: (r) => set({ currentRole: r }),
  setCurrentLanguage: (lang) => set({ currentLanguage: lang }),
  setSummaryOpen: (open) => set({ summaryOpen: open }),
  setSummaryData: (d) => set({ summaryData: d }),
}));

export default useUIStore;
