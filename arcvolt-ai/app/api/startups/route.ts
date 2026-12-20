import { authConfigured, getUserFromReq } from "@/lib/serverAuth";
import { STARTUPS, STARTUPS_UPDATED } from "@/lib/startups";
const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
export async function GET(req: Request) {
  const user = await getUserFromReq(req);
  const gated = authConfigured() && !user;
  if (new URL(req.url).searchParams.get("format") === "csv") {
    if (gated) return Response.json({ error: "login" }, { status: 401 });
    const head = ["Startup", "What they do", "City", "Role", "Level", "Last seen open", "Where we saw it", "Note"];
    const rows = STARTUPS.map(s => [s.name, s.what ?? "", s.city, s.role, s.level, s.seen, s.link, "Confirm on the company's careers page before applying"].map(esc).join(","));
    return new Response("\uFEFF" + [head.map(esc).join(","), ...rows].join("\n"), {
      headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="arcvolt-startups-hiring.csv"' },
    });
  }
  return Response.json({ rows: gated ? STARTUPS.slice(0, 2) : STARTUPS, total: STARTUPS.length, updated: STARTUPS_UPDATED, gated });
}