const hits = new Map<string, number[]>();
let day = { d: "", n: 0 };
export function limit(id: string): { ok: boolean; msg: string } {
  const now = Date.now();
  const today = new Date().toISOString().slice(0, 10);
  if (day.d !== today) day = { d: today, n: 0 };
  if (day.n >= 500) return { ok: false, msg: "Arc is resting for today. Please use the Let’s talk form or email us." };
  const arr = (hits.get(id) ?? []).filter(t => now - t < 86400e3);
  if (arr.filter(t => now - t < 60e3).length >= 6) return { ok: false, msg: "You’re asking quickly. Please wait a minute and try again." };
  if (arr.length >= 40) return { ok: false, msg: "You’ve reached today’s chat limit. Please use the Let’s talk form or email us." };
  arr.push(now); hits.set(id, arr); day.n++;
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some(t => now - t < 86400e3)) hits.delete(k);
  return { ok: true, msg: "" };
}