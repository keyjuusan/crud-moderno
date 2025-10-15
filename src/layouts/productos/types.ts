import z from "zod";
import { ProductoSchema } from "./zodSchemas";

export type Producto = z.infer<typeof ProductoSchema>