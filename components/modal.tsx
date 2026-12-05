"use client";

import { useEffect, useRef } from "react";

/** Native <dialog>: focus trap, Esc to close and focus restore come from the browser. Children mount only while open. */
export function Modal({
  open,
  onClose,
  labelledBy,
  children,
}: {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      // Esc fires "close" while `open` is still true; a close we triggered ourselves arrives with `open` already false
      onClose={() => open && onClose()}
      onClick={(e) => {
        // a click on the dim backdrop lands on the dialog element itself
        if (e.target === e.currentTarget) onClose();
      }}
      className="m-auto w-[calc(100%-48px)] max-w-[480px] overflow-clip rounded-[32px] bg-page p-0 text-ink shadow-dialog backdrop:bg-black/35"
    >
      {open && <div className="p-6 md:p-10">{children}</div>}
    </dialog>
  );
}
