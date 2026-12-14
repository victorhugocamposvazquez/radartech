import { cache } from "react";
import { createClient } from "@/lib/supabase/server";

export type PanelSession = {
  user: { id: string; email: string; createdAt: string | null; lastSignInAt: string | null };
  workspace: { id: string; name: string; slug: string; plan: string; role: string } | null;
};

/** Usuario y espacio de trabajo actuales. Se memoriza por petición. */
export const getPanelSession = cache(async (): Promise<PanelSession | null> => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: membership } = await supabase
    .from("workspace_members")
    .select("role, workspaces(id, name, slug, plan)")
    .eq("user_id", user.id)
    .limit(1)
    .maybeSingle();

  const ws = membership?.workspaces as unknown as { id: string; name: string; slug: string; plan: string } | null;
  return {
    user: {
      id: user.id,
      email: user.email ?? "",
      createdAt: user.created_at ?? null,
      lastSignInAt: user.last_sign_in_at ?? null,
    },
    workspace: ws ? { ...ws, role: membership!.role } : null,
  };
});

export { eur, formatDate, initials, PLAN_LABEL, ROLE_LABEL } from "./format";
