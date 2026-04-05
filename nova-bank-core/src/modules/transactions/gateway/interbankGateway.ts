import {TransactionInput} from "../contracts/transaction.input";
import {TransactionSummaryView} from "../contracts/transaction-summary.view";

export interface InterbankResult {
    success: boolean;
    id: string;
    createdAt: Date;
}

export interface InterbankGateway {
    processTransaction(transactionInput: TransactionInput): Promise<TransactionSummaryView>;
}