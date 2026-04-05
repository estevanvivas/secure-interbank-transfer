import { z } from "zod";

export const verifyOtpInputSchema = z.object({
  email: z.email({
    message: "El formato del correo no es valido.",
  }),
  code: z.string().regex(/^\d{6}$/, {
    message: "El codigo enviado no es valido.",
  }),
});

export type VerifyOtpInput = z.infer<typeof verifyOtpInputSchema>;