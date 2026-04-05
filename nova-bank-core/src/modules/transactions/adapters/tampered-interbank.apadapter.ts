import {InterbankAdapter, InterbankTransactionData} from "./interbank.apadater";
import {TransactionInput} from "../contracts/transaction.input";
import {TransactionSummaryView} from "../contracts/transaction-summary.view";


export class TamperedInterbankAdapter extends InterbankAdapter {
    constructor(
        private readonly tamperFn: (data: InterbankTransactionData) => InterbankTransactionData
    ) {
        super();
    }

    async processTransaction(transactionInput: TransactionInput): Promise<TransactionSummaryView> {
        const payload = this.toInterbankRequest(transactionInput);
        payload.transactionData = this.tamperFn(payload.transactionData);

        const res = await fetch(`${this.baseUrl}/transactions`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(payload),
        });

        const data = await res.json();

        return this.mapToTransactionSummary(data, transactionInput);
    }
}

export const tamperedAdapter = new TamperedInterbankAdapter(
    (data) => ({ ...data, transactionAmount: data.transactionAmount * 10 })
);