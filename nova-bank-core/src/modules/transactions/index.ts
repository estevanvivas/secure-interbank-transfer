import {createTransactionRoutes} from "./transaction.routes";
import {TransactionService} from "./transaction.service";
import {InterbankAdapter} from "./adapters/interbank.apadater";
import {TransactionController} from "./transaction.controller";

const adapter = new InterbankAdapter();
const transactionService = new TransactionService(adapter);
const transactionController = new TransactionController(transactionService);
export const transactionRoutes = createTransactionRoutes(transactionController)