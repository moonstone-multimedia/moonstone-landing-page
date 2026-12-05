/** Registration closes at the start of launch day, 21 Dec 2026, India time. */
export const REGISTRATION_END = new Date("2026-12-21T00:00:00+05:30");

export type TimeLeft = { days: number; hours: number; minutes: number; seconds: number };

/** Time left until `end`, never below zero. */
export function timeLeft(end: Date, now: number): TimeLeft {
  const total = Math.max(0, Math.floor((end.getTime() - now) / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}
