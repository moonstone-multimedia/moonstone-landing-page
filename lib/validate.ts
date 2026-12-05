/** Each validator returns a message that says what to fix, or null when the value is fine. */
export function validateEmail(raw: string): string | null {
  const v = raw.trim();
  if (!v) return "Enter your email address.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
    return "Check your email address. It should look like name@example.com.";
  }
  return null;
}

export function validatePhone(raw: string): string | null {
  const v = raw.trim();
  if (!v) return "Enter your phone number.";
  const compact = v.replace(/[\s().-]/g, "");
  if (!/^\+?\d{7,15}$/.test(compact)) {
    return "Use 7 to 15 digits, with an optional +, like +1 555 000 0000.";
  }
  return null;
}
