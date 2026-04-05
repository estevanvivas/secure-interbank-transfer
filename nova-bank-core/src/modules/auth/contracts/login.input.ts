import { z } from "zod";

export const loginInputSchema = z.object({
    email: z.email({
        message: "El formato del correo no es valido.",
    }),
    password: z.string({
        error: "La contrasena es requerida.",
    }),
});

export type LoginInput = z.infer<typeof loginInputSchema>;