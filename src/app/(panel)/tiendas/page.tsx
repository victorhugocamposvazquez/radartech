import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";
import { IconStore } from "@/components/icons";

export const metadata: Metadata = { title: "Tiendas · RadarTech" };

export default function TiendasPage() {
  return (
    <ComingSoon
      title="Tiendas"
      description="Tus tiendas, su marca y los productos publicados en cada una."
      icon={<IconStore className="h-6 w-6" />}
      step="paso 3"
      bullets={["Varias tiendas por espacio", "Logo, colores y dominio por tienda", "Productos publicados", "Motor de tienda intercambiable"]}
    />
  );
}
