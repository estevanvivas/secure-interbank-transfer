import express from "express";
import cors from "cors";
import {authRoutes} from "./modules/auth";
import {usersRoutes} from "./modules/users";
import {transactionRoutes} from "./modules/transactions";
import {errorHandler} from "./shared/middleware/error-handler.middleware";

const app = express();

app.use(cors());
app.use(express.urlencoded({extended: true}));
app.use(express.json());

app.get("/health", (_, res) => {
    res.json({
        status: "Server is healthy",
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
    });
});

app.use("/auth", authRoutes);
app.use("/users", usersRoutes);
app.use("/transactions", transactionRoutes);

app.use(errorHandler);

export default app;