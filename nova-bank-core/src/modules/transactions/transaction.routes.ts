import {Router} from "express";
import {validateBody} from "../../shared/middleware/validate.middleware";
import {TransactionController} from "./transaction.controller";
import {TransactionInput, transactionInputSchema} from "./contracts/transaction.input";
import {validateToken} from "../../shared/middleware/auth.middleware";


export const createTransactionRoutes = (
    controller: TransactionController,
) => {

    const router = Router();

    router.post<{}, {}, TransactionInput>(
        "/",
        validateToken,
        validateBody(transactionInputSchema),
        controller.create
    );

    router.post<{}, {}, TransactionInput>(
        "/tampered",
        validateToken,
        controller.tampered
    );

    return router;
};