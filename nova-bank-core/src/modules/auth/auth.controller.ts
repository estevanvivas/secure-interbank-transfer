import {Request, Response} from "express";
import {AuthService} from "./services/auth.service";
import {LoginInput} from "./contracts/login.input";
import {VerifyOtpInput} from "../otp/contracts/verify-otp.input";

export class AuthController {

    constructor(
        private authService: AuthService,
    ) {
    }

    login = async (
        req: Request<{}, {}, LoginInput>,
        res: Response
    ) => {
        const result = await this.authService.login(req.body);
        return res.status(200).json(result);
    };

    verify = async (
        req: Request<{}, {}, VerifyOtpInput>,
        res: Response
    ) => {
        const result = await this.authService.verify(req.body);
        return res.status(200).json(result);
    };
}