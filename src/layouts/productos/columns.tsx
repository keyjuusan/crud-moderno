import type { ColumnDef } from "@tanstack/react-table";
import type { Producto } from "./types";

export const columns:ColumnDef<Producto>[] =[
  {
    accessorKey:"id",
    header:"#",
  },
  {
    accessorKey:"title",
    header:"Titulo",
  },
  {
    accessorKey:"price",
    header:"Precio",
  },
  {
    accessorKey:"stock",
    header:"U. Disponibles",
  }
]