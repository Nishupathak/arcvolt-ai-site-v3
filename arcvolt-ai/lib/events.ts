export type CEvent = { id: string; t: string; d: string; time: string; mode: "Online" | "Offline"; place: string; desc: string };
export const events: CEvent[] = [
  { id: "kickoff", t: "Community kickoff (edit me)", d: "2026-12-20", time: "7:00 PM IST", mode: "Online", place: "Link sent after RSVP", desc: "Meet the community, share what you are building and plan the first contest." },
];