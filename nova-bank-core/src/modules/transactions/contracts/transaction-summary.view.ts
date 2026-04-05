import {TransactionStatus} from "../transaction.entity";

export interface TransactionSummaryView {
    id: string;

    amount: number;

    sourceAccount: string;

    destination: {
        bank: string;
        account: string;
    };

    status: TransactionStatus;

    createdAt: Date;
    updatedAt: Date;
}