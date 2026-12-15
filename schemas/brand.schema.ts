import { z } from 'zod';

export const brandSchema = z.object({
  id: z.number().int().positive(),
  brand: z.string().min(1)
});

export const brandsResponseSchema = z.object({
  responseCode: z.literal(200),
  brands: z.array(brandSchema).min(1)
});
