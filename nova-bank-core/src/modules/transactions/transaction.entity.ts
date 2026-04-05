
export type TransactionStatus = "pending" | "completed" | "failed";

export interface Transaction {
    id: string;
    userId: string;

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