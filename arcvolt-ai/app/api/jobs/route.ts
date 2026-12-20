const Q: Record<string, string> = { frontend: "frontend developer", backend: "backend developer", fullstack: "full stack developer", swe: "software engineer", web: "web developer", devops: "devops engineer", aiml: "machine learning engineer" };
export async function GET(req: Request) {
  const cat = new URL(req.url).searchParams.get("cat") ?? "swe";
  const id = process.env.ADZUNA_APP_ID, key = process.env.ADZUNA_APP_KEY;
  if (!id || !key) return Response.json({ jobs: [], missingKey: true });
  const url = `https://api.adzuna.com/v1/api/jobs/in/search/1?app_id=${id}&app_key=${key}&results_per_page=10&sort_by=date&what=${encodeURIComponent(Q[cat] ?? Q.swe)}`;
  try {
    const r = await fetch(url, { next: { revalidate: 21600 } });
    if (!r.ok) return Response.json({ jobs: [] });
    const d = await r.json();
    const jobs = (d.results ?? []).map((j: any) => ({ title: j.title, company: j.company?.display_name ?? "", location: j.location?.display_name ?? "India", url: j.redirect_url, date: j.created }));
    return Response.json({ jobs });
  } catch { return Response.json({ jobs: [] }); }
}