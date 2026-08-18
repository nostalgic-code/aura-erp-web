"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuth } from "@/lib/auth";

const nav = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/crm", label: "CRM" },
  { href: "/inventory", label: "Inventory" },
  { href: "/projects", label: "Projects" },
  { href: "/admin", label: "Admin" },
];

export function StaffShell({ children }: { children: ReactNode }) {
  const { user, ready, signOut } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!ready) return;
    if (!user) router.replace("/login");
    else if (user.role === "client") router.replace("/portal");
  }, [ready, user, router]);

  if (!ready || !user || user.role === "client") {
    return <div className="p-8 text-sm text-slate-500">Loading workspace…</div>;
  }

  return (
    <div className="flex min-h-screen">
      <aside className="flex w-60 shrink-0 flex-col bg-sidebar text-slate-300">
        <div className="border-b border-white/10 px-5 py-5">
          <p className="text-xs uppercase tracking-[0.18em] text-teal-300">Aura ERP</p>
          <p className="mt-1 text-sm font-medium text-white">Staff workspace</p>
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`block rounded-lg px-3 py-2 text-sm ${
                  active ? "bg-white/10 text-white" : "hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-white/10 p-4">
          <p className="text-sm font-medium text-white">{user.name}</p>
          <p className="text-xs capitalize text-slate-400">{user.role}</p>
          <button
            type="button"
            onClick={() => {
              signOut();
              router.replace("/login");
            }}
            className="mt-3 text-xs text-teal-300 hover:text-white"
          >
            Sign out
          </button>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-8">{children}</main>
    </div>
  );
}

export function PortalShell({ children }: { children: ReactNode }) {
  const { user, ready, signOut } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!ready) return;
    if (!user) router.replace("/login?as=client");
    else if (user.role !== "client") router.replace("/dashboard");
  }, [ready, user, router]);

  if (!ready || !user || user.role !== "client") {
    return <div className="p-8 text-sm text-slate-500">Loading portal…</div>;
  }

  const items = [
    { href: "/portal", label: "Projects" },
    { href: "/portal/assets", label: "Assets" },
    { href: "/portal/requests", label: "Feature requests" },
    { href: "/portal/invoices", label: "Invoices" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-accent">Aura ERP</p>
            <p className="text-sm font-medium text-slate-900">Client portal</p>
          </div>
          <nav className="flex gap-1">
            {items.map((item) => {
              const active =
                item.href === "/portal"
                  ? pathname === "/portal" || pathname.startsWith("/portal/projects")
                  : pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3 py-1.5 text-sm ${
                    active ? "bg-accent-soft text-teal-900" : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="text-right">
            <p className="text-sm font-medium text-slate-900">{user.name}</p>
            <button
              type="button"
              onClick={() => {
                signOut();
                router.replace("/login?as=client");
              }}
              className="text-xs text-accent hover:underline"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
    </div>
  );
}
