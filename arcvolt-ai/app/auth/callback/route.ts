import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const supabase = await createSupabaseServerClient();

  if (code && supabase) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      const destination = new URL("/", request.url);
      if (url.searchParams.get("next") === "community") destination.searchParams.set("section", "community");
      return NextResponse.redirect(destination);
    }
    console.error("Could not complete sign-in:", error.message);
  }

  return NextResponse.redirect(new URL("/login?error=callback", request.url));
}
