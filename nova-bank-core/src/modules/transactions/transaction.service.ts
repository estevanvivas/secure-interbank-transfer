import {TransactionInput} from "./contracts/transaction.input";
import {InterbankGateway} from "./gateway/interbankGateway";
import {TransactionSummaryView} from "./contracts/transaction-summary.view";
import {tamperedAdapter} from "./adapters/tampered-interbank.apadapter";

export class TransactionService {
    constructor(private readonly interbankGateway: InterbankGateway) {
    }

    async create(userId: string, input: TransactionInput): Promise<TransactionSummaryView> {
        return await this.interbankGateway.processTransaction(input)
    }

    async createTampered(userId: string, input: TransactionInput): Promise<TransactionSummaryView> {
        return await tamperedAdapter.processTransaction(input)
    }
}