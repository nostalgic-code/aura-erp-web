"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useState } from "react";
import { Button, Card, Field, TextInput } from "@/components/ui";
import { useAuth } from "@/lib/auth";
import type { Role } from "@/lib/types";

function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const { signIn } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const preferClient = params.get("as") === "client";
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  function enter(role: Role) {
    signIn({ name, email, role });
    router.push(role === "client" ? "/portal" : "/dashboard");
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    enter(preferClient ? "client" : "admin");
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <p className="mb-2 text-xs uppercase tracking-[0.2em] text-accent">Aura ERP</p>
        <h1 className="text-2xl font-semibold text-slate-900">
          {mode === "login" ? "Sign in" : "Create an account"}
        </h1>
        <p className="mt-1 mb-6 text-sm text-slate-500">
          Mock auth only. Nothing is sent to a server.
        </p>
        <Card className="p-6">
          <form className="space-y-4" onSubmit={onSubmit}>
            {mode === "signup" ? (
              <Field label="Name">
                <TextInput value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
              </Field>
            ) : null}
            <Field label="Email">
              <TextInput
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={preferClient ? "you@client.example" : "you@company.example"}
              />
            </Field>
            <Field label="Password">
              <TextInput
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Anything — not checked"
              />
            </Field>
            <Button type="submit" className="w-full">
              {preferClient ? "Continue to client portal" : "Continue to staff workspace"}
            </Button>
          </form>
          <div className="mt-5 border-t border-slate-100 pt-5">
            <p className="mb-3 text-xs font-medium uppercase tracking-wide text-slate-400">
              Demo entry
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              <Button type="button" variant="secondary" onClick={() => enter("admin")}>
                Continue as staff
              </Button>
              <Button type="button" variant="secondary" onClick={() => enter("client")}>
                Continue as client
              </Button>
            </div>
          </div>
        </Card>
        <p className="mt-4 text-center text-sm text-slate-500">
          {mode === "login" ? (
            <>
              No account?{" "}
              <Link className="text-accent hover:underline" href={preferClient ? "/signup?as=client" : "/signup"}>
                Sign up
              </Link>
            </>
          ) : (
            <>
              Already have access?{" "}
              <Link className="text-accent hover:underline" href={preferClient ? "/login?as=client" : "/login"}>
                Sign in
              </Link>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

export function AuthScreen({ mode }: { mode: "login" | "signup" }) {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-slate-500">Loading…</div>}>
      <AuthForm mode={mode} />
    </Suspense>
  );
}
