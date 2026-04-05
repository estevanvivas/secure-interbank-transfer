import jwt from "jsonwebtoken";
import {env} from "../../../config/env";

import { z } from "zod";
import {UnauthorizedError} from "../../../shared/errors/unauthorized.error";

const accessTokenPayloadSchema = z.object({
    sub: z.string(),
    type: z.literal("access"),
});

export type AccessTokenPayload = z.infer<typeof accessTokenPayloadSchema>;

export class TokenService {
    private readonly secret: string;
    private readonly expiresInSeconds: number;

    constructor(
        secret = env.JWT_SECRET,
        expiresInSeconds = env.JWT_EXPIRATION_SECONDS,
    ) {
        this.secret = secret;
        this.expiresInSeconds = expiresInSeconds;
    }

    signAccessToken(payload: AccessTokenPayload): string {
        return jwt.sign(
            { ...payload, type: "access" },
            this.secret,
            {
                algorithm: "HS256",
                expiresIn: this.expiresInSeconds,
            }
        );
    }

    verifyAccessToken(token: string): string {
        try {
            const decoded = jwt.verify(token, this.secret);
            const { sub } = accessTokenPayloadSchema.parse(decoded);
            return sub;
        } catch (error) {
            if (error instanceof jwt.TokenExpiredError) {
                throw new UnauthorizedError("El token ha expirado.");
            }
            if (error instanceof jwt.JsonWebTokenError) {
                throw new UnauthorizedError("El token no es valido.");
            }
            if (error instanceof z.ZodError) {
                throw new UnauthorizedError("El token no es valido.");
            }
            throw error;
        }
    }
}