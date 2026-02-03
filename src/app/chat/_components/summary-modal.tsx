"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type SummaryResult = {
  summary?: string;
  symptoms?: string[];
  medications?: string[];
  diagnoses?: string[];
  follow_ups?: string[];
};

interface Props {
  open: boolean;
  onClose: () => void;
  data: SummaryResult | null;
}

export function SummaryModal({ open, onClose, data }: Props) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Conversation Summary</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 text-sm text-slate-700 dark:text-slate-200">
          <div>
            <h4 className="font-semibold">Summary</h4>
            <p>{data?.summary || "No summary available."}</p>
          </div>

          <div>
            <h4 className="font-semibold">Symptoms</h4>
            <ul className="list-disc pl-5">
              {(data?.symptoms || []).map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold">Medications</h4>
            <ul className="list-disc pl-5">
              {(data?.medications || []).map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold">Diagnoses</h4>
            <ul className="list-disc pl-5">
              {(data?.diagnoses || []).map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold">Follow Ups</h4>
            <ul className="list-disc pl-5">
              {(data?.follow_ups || []).map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
