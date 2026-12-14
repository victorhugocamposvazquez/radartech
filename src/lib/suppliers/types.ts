/** Producto tal como lo entrega un proveedor, ya normalizado. */
export type SupplierProduct = {
  ref: string;
  title: string;
  category: string | null;
  imageUrl: string | null;
  /** Precio de coste en la moneda del proveedor. */
  cost: number | null;
  currency: "USD" | "EUR";
  /** Tiendas que ya tienen el producto listado. Sirve de señal de competencia y, en serie, de demanda. */
  listedCount: number | null;
  inventory: number | null;
  hasCeCertification: boolean | null;
  /** País del almacén desde el que se consultó. */
  warehouseCountry: string;
  url: string | null;
  raw: Record<string, unknown>;
};

export type ListOptions = {
  warehouseCountries: string[];
  pagesPerQuery: number;
};

/** Contrato que cumple cualquier proveedor. Cambiar de proveedor es añadir otro adaptador. */
export interface SupplierAdapter {
  readonly slug: string;
  listCandidates(options: ListOptions): Promise<SupplierProduct[]>;
}
