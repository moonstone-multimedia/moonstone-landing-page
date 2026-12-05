import type { Contact } from "@/components/contact-dialog";

/** Sends the sign-up to Web3Forms. Resolves to an error message that tells the visitor what to do, or null when it was saved. */
export async function submitContact({ email, phone }: Contact): Promise<string | null> {
  const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
  if (!key) return "Sign-up isn't connected yet. Please try again later.";

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: key,
        subject: "New launch sign-up from the Moonstone landing page",
        from_name: "Moonstone landing page",
        email,
        phone,
      }),
    });
    const json = await res.json();
    return json.success ? null : "We couldn't save your contact. Check the details and try again.";
  } catch {
    return "We couldn't reach the server. Check your connection and try again.";
  }
}
