import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";
import { IconMoney } from "@/components/icons";

export const metadata: Metadata = { title: "Ingresos · RadarTech" };

export default function IngresosPage() {
  return (
    <ComingSoon
      title="Ingresos"
      description="Ventas, comisiones de afiliado, costes y reinversión."
      icon={<IconMoney className="h-6 w-6" />}
      step="paso 3"
      bullets={["Ventas y margen por producto", "Comisiones de afiliado", "Coste por venta", "Presupuesto reinvertido"]}
    />
  );
}
