import { authConfigured, getUserFromReq } from "@/lib/serverAuth";
export async function GET(req: Request) {
  const url = process.env.COMMUNITY_JOIN_URL ?? "";
  if (!authConfigured()) return Response.json({ url });
  const user = await getUserFromReq(req);
  if (!user) return Response.json({ url: "" }, { status: 401 });
  return Response.json({ url });
}