import {ErrorRequestHandler} from "express";
import {ConflictError} from "../errors/conflict.error";
import {InvalidOperationError} from "../errors/invalid-operation.error";
import {UnauthorizedError} from "../errors/unauthorized.error";

interface ErrorResponseBody {
    error: string;
    path: string;
    timestamp: string;
}

function mapError(error: Error): { status: number; body: Omit<ErrorResponseBody, "path" | "timestamp"> } {
    if (error instanceof UnauthorizedError) {
        return {
            status: 401,
            body: {
                error: error.message
            },
        };
    }

    if (error instanceof ConflictError) {
        return {
            status: 409,
            body: {
                error: error.message,
            },
        };
    }

    if (error instanceof InvalidOperationError) {
        return {
            status: 422,
            body: {
                error: error.message,
            },
        };
    }

    return {
        status: 500,
        body: {
            error: "Ocurrio un error inesperado.",
        },
    };
}

export const errorHandler: ErrorRequestHandler = (error, req, res, _next) => {
    const mapped = mapError(error);

    return res.status(mapped.status).json({
        ...mapped.body,
        path: req.originalUrl,
        timestamp: new Date().toISOString(),
    } satisfies ErrorResponseBody);
};
