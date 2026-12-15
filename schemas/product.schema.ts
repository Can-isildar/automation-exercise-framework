import { z } from 'zod';

export const productSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1),
  price: z.string().regex(/^Rs\. \d+$/), // örn. "Rs. 500"
  brand: z.string().min(1),
  category: z.object({
    usertype: z.object({ usertype: z.string().min(1) }),
    category: z.string().min(1)
  })
});

export const productsResponseSchema = z.object({
  responseCode: z.literal(200),
  products: z.array(productSchema).min(1)
});
