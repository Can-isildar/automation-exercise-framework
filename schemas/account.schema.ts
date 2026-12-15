import { z } from 'zod';

// Alan adları istekten farklı: birth_date -> birth_day, firstname -> first_name.
export const userDetailSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1),
  email: z.email(),
  title: z.string(),
  birth_day: z.string(),
  birth_month: z.string(),
  birth_year: z.string(),
  first_name: z.string(),
  last_name: z.string(),
  company: z.string(),
  address1: z.string(),
  address2: z.string(),
  country: z.string(),
  state: z.string(),
  city: z.string(),
  zipcode: z.string()
});

export const userDetailResponseSchema = z.object({
  responseCode: z.literal(200),
  user: userDetailSchema
});
