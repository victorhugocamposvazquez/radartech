"use client";

import { useActionState } from "react";
import { Logo } from "@/components/logo";
import { login, type LoginState } from "./actions";

const input =
  "w-full rounded-md border-0 bg-white px-3 py-2 text-[15px] text-[#1a1f36] shadow-[0_0_0_1px_rgb(60_66_87/0.16),0_2px_5px_rgb(60_66_87/0.08)] outline-none transition placeholder:text-[#a3acb9] focus:shadow-[0_0_0_1px_#5b5bf6,0_0_0_4px_rgb(91_91_246/0.25)]";

export default function LoginPage() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f6f9fc]">
      <div className="ribbon" aria-hidden="true">
        <span className="ribbon-stripe right-0 top-[640px] w-1/4" />
        <span className="ribbon-stripe left-0 top-[700px] w-1/5 bg-white/10" />
      </div>

      <div className="relative flex min-h-screen flex-col items-center px-5 pb-10 pt-12 sm:pt-20">
        <Logo light className="mb-10 text-2xl" />

        <main className="w-full max-w-[460px] rounded-lg bg-white px-6 py-10 shadow-[0_15px_35px_0_rgb(60_66_87/0.08),0_5px_15px_0_rgb(0_0_0/0.12)] sm:px-12">
          <h1 className="text-2xl font-semibold tracking-tight text-[#1a1f36]">Accede a tu cuenta</h1>

          <form action={action} className="mt-8 space-y-6">
            <label className="block space-y-2">
              <span className="text-sm font-medium text-[#3c4257]">Correo electrónico</span>
              <input name="email" type="email" required autoComplete="email" className={input} />
            </label>
            <label className="block space-y-2">
              <span className="text-sm font-medium text-[#3c4257]">Contraseña</span>
              <input name="password" type="password" required minLength={8} autoComplete="current-password" className={input} />
            </label>

            {state.error && <p role="alert" className="text-sm text-[#df1b41]">{state.error}</p>}
            {state.notice && <p role="status" className="text-sm text-[#05690d]">{state.notice}</p>}

            <button
              name="intent"
              value="login"
              disabled={pending}
              className="w-full rounded-md bg-brand-500 px-4 py-2.5 text-[15px] font-semibold text-white shadow-[0_1px_1px_rgb(0_0_0/0.12),0_2px_5px_rgb(60_66_87/0.12),inset_0_-1px_0_rgb(0_0_0/0.12)] transition hover:bg-brand-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30 disabled:opacity-60"
            >
              {pending ? "Un momento…" : "Continuar"}
            </button>

            <p className="border-t border-[#e3e8ee] pt-6 text-center text-sm text-[#697386]">
              ¿No tienes cuenta?{" "}
              <button name="intent" value="signup" disabled={pending} className="font-semibold text-brand-600 hover:text-[#1a1f36] disabled:opacity-60">
                Créala con estos datos
              </button>
            </p>
          </form>
        </main>

        <footer className="mt-8 flex gap-5 text-sm text-[#697386]">
          <span>© RadarTech</span>
          <span aria-hidden="true">·</span>
          <span>Ventas en piloto automático</span>
        </footer>
      </div>
    </div>
  );
}
