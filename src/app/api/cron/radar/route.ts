import { fetchUsdPerEur } from "@/lib/fx";
import { runRadarIngest } from "@/lib/radar/ingest";
import { createAdminClient } from "@/lib/supabase/admin";
import { CjAdapter } from "@/lib/suppliers/cj";

export const maxDuration = 300;

// Lo llama Vercel Cron una vez al día (ver vercel.json) con la cabecera Authorization: Bearer CRON_SECRET.
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }
  const apiKey = process.env.CJ_API_KEY;
  if (!apiKey) return Response.json({ error: "Falta CJ_API_KEY" }, { status: 503 });

  const db = createAdminClient();
  try {
    const summary = await runRadarIngest({
      db,
      supplier: new CjAdapter(apiKey),
      workspaceSlug: "radartech",
      usdPerEur: await fetchUsdPerEur(),
    });
    return Response.json({ ok: true, ...summary });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("Fallo en la recogida del radar:", message);
    // Deja constancia en el panel; si esto también falla, el error original ya está en los registros.
    const workspace = await db.from("workspaces").select("id").eq("slug", "radartech").single();
    if (workspace.data) {
      await db.from("alerts").insert({ workspace_id: workspace.data.id, severity: "error", title: "Falló la recogida diaria del radar", detail: { message } });
    }
    return Response.json({ ok: false, error: message }, { status: 500 });
  }
}
