"use client";

import { useState } from "react";
import { ContactDialog } from "@/components/contact-dialog";
import { CountdownCard } from "@/components/countdown-card";
import { Hero } from "@/components/hero";
import { SavedDialog } from "@/components/saved-dialog";
import { submitContact } from "@/lib/submit-contact";

/** Owns the sign-up state: which dialog is open and whether this visit has registered. */
export function Landing() {
  const [dialog, setDialog] = useState<"form" | "saved" | null>(null);
  const [registered, setRegistered] = useState(false); // session only: resets on reload

  const close = () => setDialog(null);

  return (
    <main id="top" className="flex-1">
      <Hero registered={registered} onNotify={() => setDialog("form")} />
      <CountdownCard registered={registered} onSave={() => setDialog("form")} />
      <ContactDialog
        open={dialog === "form"}
        onClose={close}
        onSubmit={async (contact) => {
          const error = await submitContact(contact);
          if (!error) {
            setRegistered(true);
            setDialog("saved");
          }
          return error;
        }}
      />
      <SavedDialog open={dialog === "saved"} onClose={close} />
    </main>
  );
}
