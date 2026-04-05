import { Router } from "express";
import {AuthController} from "./auth.controller";
import {LoginInput, loginInputSchema} from "./contracts/login.input";
import {validateBody} from "../../shared/middleware/validate.middleware";
import {VerifyOtpInput, verifyOtpInputSchema} from "../otp/contracts/verify-otp.input";
import {loginRateLimit, verifyOtpRateLimit} from "../../shared/middleware/rate-limit.middleware";

export const createAuthRoutes = (
    controller: AuthController
) => {

    const router = Router();

    router.post<{}, {}, LoginInput>(
        "/login",
        loginRateLimit,
        validateBody(loginInputSchema),
        controller.login
    );
    router.post<{}, {}, VerifyOtpInput>(
        "/verify",
        verifyOtpRateLimit,
        validateBody(verifyOtpInputSchema),
        controller.verify
    );

    return router;
};