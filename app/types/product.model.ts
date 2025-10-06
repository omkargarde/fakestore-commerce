import z from "zod";

export interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
}

export const ProductFormSchema = z.object({
    title: z.string().trim().min(1),
    price: z.coerce.number().positive(),
    description: z.string().trim().min(1),
    category: z.string().trim().min(1),
    image: z.url(),
});

export type ProductFormData = z.infer<typeof ProductFormSchema>;
