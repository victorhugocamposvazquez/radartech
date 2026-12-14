"use client";

import { useActionState } from "react";
import { login, type LoginState } from "./actions";

const input =
  "w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:focus:border-neutral-100";

export default function LoginPage() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <form action={action} className="w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-semibold tracking-tight">RadarTech</h1>
        <label className="block space-y-1 text-sm">
          <span>Correo</span>
          <input name="email" type="email" required autoComplete="email" className={input} />
        </label>
        <label className="block space-y-1 text-sm">
          <span>Contraseña</span>
          <input name="password" type="password" required minLength={8} autoComplete="current-password" className={input} />
        </label>
        {state.error && <p role="alert" className="text-sm text-red-600">{state.error}</p>}
        {state.notice && <p role="status" className="text-sm text-emerald-700">{state.notice}</p>}
        <div className="flex gap-2">
          <button name="intent" value="login" disabled={pending} className="flex-1 rounded-md bg-neutral-900 px-3 py-2 text-sm font-medium text-white disabled:opacity-50 dark:bg-white dark:text-neutral-900">
            Entrar
          </button>
          <button name="intent" value="signup" disabled={pending} className="flex-1 rounded-md border border-neutral-300 px-3 py-2 text-sm font-medium disabled:opacity-50 dark:border-neutral-700">
            Crear cuenta
          </button>
        </div>
      </form>
    </main>
  );
}
