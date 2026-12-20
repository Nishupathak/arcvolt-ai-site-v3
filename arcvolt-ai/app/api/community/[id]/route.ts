import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "Community sign-in is not configured yet." }, { status: 503 });
  }

  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError) {
    console.error("Could not verify community admin:", userError.message);
    return NextResponse.json({ error: "Could not verify your sign-in. Please sign in again." }, { status: 401 });
  }
  if (!user) {
    return NextResponse.json({ error: "Sign in as the site admin to delete posts." }, { status: 401 });
  }
  if (!process.env.COMMUNITY_ADMIN_USER_ID || user.id !== process.env.COMMUNITY_ADMIN_USER_ID) {
    return NextResponse.json({ error: "Only the site admin can delete community posts." }, { status: 403 });
  }

  const { id } = await params;
  if (!UUID_PATTERN.test(id)) {
    return NextResponse.json({ error: "Invalid post ID." }, { status: 400 });
  }

  const adminClient = createSupabaseAdminClient();
  if (!adminClient) {
    return NextResponse.json({ error: "Admin delete is not configured yet." }, { status: 503 });
  }

  const { data, error } = await adminClient.from("community_posts").delete().eq("id", id).select("id").single();
  if (error) {
    console.error("Could not delete community post:", error.message);
    return NextResponse.json({ error: "Could not delete the post. Please try again." }, { status: 500 });
  }
  if (!data) {
    return NextResponse.json({ error: "Post not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
