import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";
import { IconVideo } from "@/components/icons";

export const metadata: Metadata = { title: "Vídeos · RadarTech" };

export default function VideosPage() {
  return (
    <ComingSoon
      title="Vídeos"
      description="Generación y publicación de vídeos para validar productos."
      icon={<IconVideo className="h-6 w-6" />}
      step="paso 2"
      bullets={["Galería de vídeos por producto", "Origen: IA, proveedor o mezcla", "Resultados por red social", "Coste y ventas por vídeo"]}
    />
  );
}
