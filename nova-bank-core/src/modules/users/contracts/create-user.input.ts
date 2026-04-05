import { z } from "zod";

export const createUserInputSchema = z.object({
    email: z.email({
        message: "El correo electronico no es valido.",
    }),
    password: z.string()
        .min(8, {
            message: "La contrasena debe tener al menos 8 caracteres.",
        })
        .max(99, {
            message: "La contrasena no puede superar 99 caracteres.",
        }),
});

export type CreateUserInput = z.infer<typeof createUserInputSchema>;
