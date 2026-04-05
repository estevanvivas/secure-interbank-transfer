import {TransactionService} from "./transaction.service";
import {Request, Response} from "express";
import {TransactionInput} from "./contracts/transaction.input";


export class TransactionController {
    constructor(private readonly transactionService: TransactionService) {
    }

    create = async (
        req: Request<{}, {}, TransactionInput>,
        res: Response
    ) => {
        const result = await this.transactionService.create(req.user!, req.body);
        return res.status(200).json(result);
    };

    tampered = async (
        req: Request<{}, {}, TransactionInput>,
        res: Response
    ) => {
        const result = await this.transactionService.createTampered(req.user!, req.body);
        return res.status(200).json(result);
    };

}