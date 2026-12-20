import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const MAX_POST_LENGTH = 3000;

export async function GET() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "Community sign-in is not configured yet." }, { status: 503 });
  }

  const [{ data: posts, error: postsError }, { data: { user }, error: userError }] = await Promise.all([
    supabase.from("community_posts").select("id, author_name, content, created_at").order("created_at", { ascending: false }).limit(100),
    supabase.auth.getUser(),
  ]);

  if (postsError || userError) {
    console.error("Could not load community feed:", postsError?.message ?? userError?.message);
    return NextResponse.json({ error: "Could not load the community feed. Please try again." }, { status: 500 });
  }

  return NextResponse.json({
    posts,
    viewer: {
      id: user?.id ?? null,
      email: user?.email ?? null,
      isAdmin: Boolean(user && process.env.COMMUNITY_ADMIN_USER_ID === user.id),
    },
  });
}

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "Community sign-in is not configured yet." }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Post content must be valid JSON." }, { status: 400 });
  }

  if (typeof body !== "object" || body === null || Array.isArray(body) || !("content" in body) || typeof body.content !== "string") {
    return NextResponse.json({ error: "Write a post before publishing." }, { status: 400 });
  }

  const content = body.content.trim();
  if (!content || content.length > MAX_POST_LENGTH) {
    return NextResponse.json({ error: `Posts must be between 1 and ${MAX_POST_LENGTH} characters.` }, { status: 400 });
  }

  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError) {
    console.error("Could not verify community member:", userError.message);
    return NextResponse.json({ error: "Could not verify your sign-in. Please sign in again." }, { status: 401 });
  }
  if (!user) {
    return NextResponse.json({ error: "Sign in to publish a community post." }, { status: 401 });
  }

  const metadataName = user.user_metadata?.full_name ?? user.user_metadata?.name;
  const authorName = (typeof metadataName === "string" ? metadataName : user.email?.split("@")[0] ?? "Member").trim().slice(0, 60);
  const { data: post, error: insertError } = await supabase
    .from("community_posts")
    .insert({ user_id: user.id, author_name: authorName || "Member", content })
    .select("id, author_name, content, created_at")
    .single();

  if (insertError) {
    console.error("Could not publish community post:", insertError.message);
    return NextResponse.json({ error: "Could not publish your post. Please try again." }, { status: 500 });
  }

  return NextResponse.json({ post }, { status: 201 });
}
