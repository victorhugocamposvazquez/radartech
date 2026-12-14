"use client";

import { useActionState } from "react";
import { Logo } from "@/components/logo";
import { login, type LoginState } from "./actions";

const input =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15";

const FEATURES = [
  "Detecta productos antes de que se saturen",
  "Valida con vídeo orgánico antes de gastar",
  "Decide con datos, sin intervención manual",
];

export default function LoginPage() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="mesh relative hidden overflow-hidden lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div className="grid-lines absolute inset-0" aria-hidden="true" />
        <Logo light className="relative text-lg" />
        <div className="relative max-w-md space-y-6">
          <h2 className="text-4xl font-semibold leading-tight tracking-tight text-white">
            Ventas en piloto automático, decididas por datos.
          </h2>
          <ul className="space-y-3 text-white/80">
            {FEATURES.map((f) => (
              <li key={f} className="flex items-center gap-3">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-white/15 text-xs text-white" aria-hidden="true">✓</span>
                {f}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-xs text-white/50">© RadarTech</p>
      </aside>

      <main className="flex items-center justify-center bg-white p-6 sm:p-12">
        <div className="w-full max-w-sm">
          <Logo className="mb-10 text-lg lg:hidden" />
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Accede a tu cuenta</h1>
          <p className="mt-1.5 text-sm text-slate-500">Entra con tu correo y contraseña.</p>

          <form action={action} className="mt-8 space-y-5">
            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-slate-700">Correo</span>
              <input name="email" type="email" required autoComplete="email" placeholder="tu@correo.com" className={input} />
            </label>
            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-slate-700">Contraseña</span>
              <input name="password" type="password" required minLength={8} autoComplete="current-password" placeholder="Mínimo 8 caracteres" className={input} />
            </label>

            {state.error && (
              <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>
            )}
            {state.notice && (
              <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{state.notice}</p>
            )}

            <button
              name="intent"
              value="login"
              disabled={pending}
              className="w-full rounded-lg bg-gradient-to-b from-brand-500 to-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-brand-600/30 ring-1 ring-inset ring-white/10 transition hover:from-brand-600 hover:to-brand-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30 disabled:opacity-60"
            >
              {pending ? "Un momento…" : "Entrar"}
            </button>
            <div className="relative text-center text-xs text-slate-400">
              <span className="relative z-10 bg-white px-2">¿Primera vez?</span>
              <span className="absolute inset-x-0 top-1/2 h-px bg-slate-200" aria-hidden="true" />
            </div>
            <button
              name="intent"
              value="signup"
              disabled={pending}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20 disabled:opacity-60"
            >
              Crear cuenta
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
