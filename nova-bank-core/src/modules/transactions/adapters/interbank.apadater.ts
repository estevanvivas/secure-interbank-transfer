import {InterbankGateway, InterbankResult} from "../gateway/interbankGateway";
import {TransactionInput} from "../contracts/transaction.input";
import {env} from "../../../config/env";
import {createHmac} from "node:crypto";
import {TransactionSummaryView} from "../contracts/transaction-summary.view";

export interface InterbankTransactionData {
    transactionAmount: number;
    sourceAccountNumber: string;
    sourceRoutingNumber: string;
    targetAccountNumber: string;
    targetRoutingNumber: string;
}

interface InterbankRequest {
    transactionData: InterbankTransactionData
    hash: string;
}

interface InterbankResponse {
    success: boolean;
    amount: number;
    transactionId: string;
    timestamp: number;
}

export class InterbankAdapter implements InterbankGateway {
    constructor(
        protected readonly baseUrl = env.INTERBANK_URL,
        private readonly sourceBankRouting = env.BANK_ROUTING_NUMBER,
        private readonly hashSecret = env.INTERBANK_HASH_SECRET,
    ) {
    }

    async processTransaction(transactionInput: TransactionInput): Promise<TransactionSummaryView> {
        const payload = this.toInterbankRequest(transactionInput);

        const res = await fetch(`${this.baseUrl}/transactions`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(payload),
        });

        const data: InterbankResponse = await res.json();

        return this.mapToTransactionSummary(data, transactionInput);
    }

    protected toInterbankRequest(transaction: TransactionInput): InterbankRequest {
        const transactionData = {
            transactionAmount: transaction.amount,
            sourceAccountNumber: transaction.sourceAccount,
            sourceRoutingNumber: this.sourceBankRouting,
            targetAccountNumber: transaction.destination.account,
            targetRoutingNumber: "9999",
        };

        return {
            transactionData: transactionData,
            hash: this.generateHash(transactionData),
        };
    }

    protected mapToTransactionSummary(response: InterbankResponse, transactionData: TransactionInput): TransactionSummaryView {
        return {
            id: response.transactionId,
            destination: transactionData.destination,
            sourceAccount: transactionData.sourceAccount,
            amount: response.amount,
            status: response.success ? "completed" : "failed",
            createdAt: new Date(response.timestamp * 1000),
            updatedAt: new Date(response.timestamp * 1000)
        };
    }

    private generateHash(data: InterbankTransactionData): string {
        const canonical = [
            `sourceAccountNumber=${data.sourceAccountNumber}`,
            `sourceRoutingNumber=${data.sourceRoutingNumber}`,
            `targetAccountNumber=${data.targetAccountNumber}`,
            `targetRoutingNumber=${data.targetRoutingNumber}`,
            `transactionAmount=${data.transactionAmount.toFixed(2)}`,
        ]
            .sort()
            .join("&");

        return createHmac("sha256", this.hashSecret)
            .update(canonical)
            .digest("hex");
    }
}