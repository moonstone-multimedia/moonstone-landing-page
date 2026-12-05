"use client";

import { Modal } from "@/components/modal";

/** Confirmation shown after the contact was saved. */
export function SavedDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} labelledBy="saved-title">
      <div className="flex flex-col gap-8">
        <p className="font-mono text-[11px] leading-[13.2px] tracking-[0.66px] uppercase">
          Contact saved
        </p>
        <div className="flex flex-col gap-4">
          <h2
            id="saved-title"
            className="text-[40px] leading-[48px] font-light tracking-[-1.44px]"
          >
            Your contact
            <br />
            has been saved.
          </h2>
          <p className="text-base leading-6 font-light">
            Our team will reach out to you at the earliest.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          autoFocus
          className="h-12 w-full cursor-pointer rounded-full bg-ink text-[15px] leading-[18px] font-medium text-pampas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          Got it
        </button>
      </div>
    </Modal>
  );
}
