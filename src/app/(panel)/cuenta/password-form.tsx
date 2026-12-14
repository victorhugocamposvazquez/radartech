"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui";
import { changePassword, type PasswordState } from "./actions";

const input =
  "w-full rounded-md bg-white px-3 py-1.5 text-sm shadow-[0_0_0_1px_rgb(64_68_82/0.16),0_2px_5px_rgb(64_68_82/0.08)] outline-none transition focus:shadow-[0_0_0_1px_#5b5bf6,0_0_0_4px_rgb(91_91_246/0.2)]";

export function PasswordForm() {
  const [state, action, pending] = useActionState<PasswordState, FormData>(changePassword, {});
  return (
    <form action={action} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-[#414552]">Nueva contraseña</span>
          <input name="password" type="password" required minLength={8} autoComplete="new-password" className={input} />
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-[#414552]">Repítela</span>
          <input name="confirm" type="password" required minLength={8} autoComplete="new-password" className={input} />
        </label>
      </div>
      {state.error && <p role="alert" className="text-sm text-[#df1b41]">{state.error}</p>}
      {state.ok && <p role="status" className="text-sm text-emerald-700">Contraseña actualizada.</p>}
      <Button variant="primary" disabled={pending}>
        {pending ? "Guardando…" : "Cambiar contraseña"}
      </Button>
    </form>
  );
}
