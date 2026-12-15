import { z } from 'zod';

// Yalnızca kod ve mesaj dönen yanıtlar (hata, hesap oluşturma, silme, login).
export const messageResponseSchema = z.object({
  responseCode: z.number().int(),
  message: z.string().min(1)
});
