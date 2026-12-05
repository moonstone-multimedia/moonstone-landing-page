"use client";

import { useState } from "react";
import { ContactDialog } from "@/components/contact-dialog";
import { CountdownCard } from "@/components/countdown-card";
import { Hero } from "@/components/hero";
import { submitContact } from "@/lib/submit-contact";

/** Owns the sign-up state: which dialog is open and whether this visit has registered. */
export function Landing() {
  const [formOpen, setFormOpen] = useState(false);

  return (
    <main id="top" className="flex-1">
      <Hero onNotify={() => setFormOpen(true)} />
      <CountdownCard onSave={() => setFormOpen(true)} />
      <ContactDialog
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={async (contact) => {
          const error = await submitContact(contact);
          if (!error) setFormOpen(false);
          return error;
        }}
      />
    </main>
  );
}
