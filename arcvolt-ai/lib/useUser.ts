"use client";
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "./supabase";
export function useUser() {
  const [u, setU] = useState<User | null>(null);
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setU(data.session?.user ?? null));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setU(s?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);
  return u;
}