"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";

export default function HomePage() {
  const { user, ready } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!ready) return;
    if (!user) router.replace("/login");
    else if (user.role === "client") router.replace("/portal");
    else router.replace("/dashboard");
  }, [ready, user, router]);

  return <div className="p-8 text-sm text-slate-500">Opening Aura ERP…</div>;
}
