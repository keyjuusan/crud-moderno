import z from "zod";

export const ProductoSchema = z.strictObject({
    id:z.coerce.number().optional(),
    title: z.coerce.string(),
    price: z.float32(),
    stock: z.coerce.number().optional()
})