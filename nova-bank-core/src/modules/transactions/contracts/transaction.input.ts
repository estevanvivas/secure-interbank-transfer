import { z } from "zod";

export const transactionInputSchema = z.object({
    amount: z.number({
        error: "El monto debe ser un número",
    }).positive("El monto debe ser mayor a 0"),

    sourceAccount: z.string({
        error: "La cuenta de origen es requerida",
    }).min(1, "La cuenta de origen no puede estar vacía"),

    destination: z.object({
        bank: z.string({
            error: "El banco de destino es requerido",
        }).min(1, "El banco de destino no puede estar vacío"),

        account: z.string({
            error: "La cuenta de destino es requerida",
        }).min(1, "La cuenta de destino no puede estar vacía"),
    }),
});

export type TransactionInput = z.infer<typeof transactionInputSchema>;