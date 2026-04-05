import {Request, Response, NextFunction} from "express";
import {tokenService} from "../../modules/auth";
import {UnauthorizedError} from "../errors/unauthorized.error";

export function validateToken(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
        throw new UnauthorizedError("El token de autenticación no se ha proporcionado.");
    }

    const token = authHeader.split(" ")[1];

    req.user = tokenService.verifyAccessToken(token);
    next();
}