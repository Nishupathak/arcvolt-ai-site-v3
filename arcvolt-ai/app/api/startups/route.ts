import writeExcelFile from "write-excel-file/node";
import { getUserFromReq } from "@/lib/serverAuth";
import { STARTUPS, STARTUPS_UPDATED } from "@/lib/startups";
export async function GET(req: Request) {
  const user = await getUserFromReq(req);
  const gated = !user;
  if (new URL(req.url).searchParams.get("format") === "xlsx") {
    if (!user) return Response.json({ error: "Please sign in to download the full startup sheet." }, { status: 401 });

    const header = (value: string) => ({
      value,
      fontWeight: "bold" as const,
      textColor: "#FFFFFF",
      backgroundColor: "#172554",
      alignVertical: "center" as const,
      wrap: true,
      height: 32,
    });
    const linkCell = (url: string, label: string) => ({
      value: label,
      formula: `HYPERLINK("${url.replace(/"/g, '""')}","${label}")`,
      textColor: "#1D4ED8",
      textDecoration: { underline: true as const },
    });
    const columns = [
      { width: 25 }, { width: 52 }, { width: 28 }, { width: 24 }, { width: 28 },
      { width: 26 }, { width: 20 }, { width: 26 }, { width: 24 }, { width: 52 },
    ];
    const rows = [
      [
        header("Company"),
        header("About the company"),
        header("Role"),
        header("Location"),
        header("Type / level"),
        header("Application deadline"),
        header("Last seen open"),
        header("Job listing"),
        header("Company website"),
        header("Important note"),
      ],
      ...STARTUPS.map(startup => [
        { value: startup.name, fontWeight: "bold" as const, wrap: true },
        { value: startup.what, wrap: true },
        { value: startup.role, wrap: true },
        { value: startup.city, wrap: true },
        { value: startup.level, wrap: true },
        { value: startup.deadline ?? "Not listed by the source", wrap: true },
        startup.seen,
        linkCell(startup.link, "Open job listing"),
        linkCell(startup.companyUrl, "Visit company website"),
        { value: "Check the listing for current availability and the closing date before applying.", wrap: true },
      ]),
    ];
    const readMeRows = [
      [header("Field"), header("How to use this workbook")],
      ["Updated", STARTUPS_UPDATED],
      ["Application deadline", "Only included when the source provides one. Otherwise, check the listing directly."],
      ["Last seen open", "The date the opening was last observed. It does not guarantee the role is still available."],
      ["Job listing", "Some links lead to job boards or search pages rather than a direct employer application."],
      ["Company website", "Use the official site for background about the company."],
      ["Community", "Visit the Community tab on arcvolt.ai for more opportunities and updates."],
    ];
    const buffer = await writeExcelFile([
      {
        sheet: "Startup Hiring",
        data: rows,
        columns,
        orientation: "landscape",
        stickyRowsCount: 1,
        autoFilter: { from: { row: 1, column: 1 }, to: { row: rows.length, column: 10 } },
        showGridLines: false,
        zoomScale: 90,
      },
      {
        sheet: "Read Me",
        data: readMeRows,
        columns: [{ width: 26 }, { width: 92 }],
        showGridLines: false,
      },
    ], { fontFamily: "Aptos", fontSize: 10 }).toBuffer();
    return new Response(new Uint8Array(buffer), {
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": 'attachment; filename="arcvolt-startups-hiring.xlsx"',
        "Cache-Control": "private, no-store",
      },
    });
  }

  const previewCount = Math.ceil(STARTUPS.length / 2);
  return Response.json({ rows: gated ? STARTUPS.slice(0, previewCount) : STARTUPS, total: STARTUPS.length, updated: STARTUPS_UPDATED, gated });
}