import {LoginInput} from "../contracts/login.input";
import {UsersService} from "../../users/user.service";
import {OtpService} from "../../otp/otp.service";
import {VerifyOtpInput} from "../../otp/contracts/verify-otp.input";
import {TokenService} from "./token.service";
import {LoginOtpRequiredView} from "../contracts/ogin-otp-required.view";
import {AuthenticatedView} from "../contracts/authenticated.view";
import {UnauthorizedError} from "../../../shared/errors/unauthorized.error";
import {EmailService} from "../../notifications/email.service";
import {userService} from "../../users";

export class AuthService {
    constructor(
        private usersService: UsersService,
        private otpService: OtpService,
        private tokenService: TokenService,
        private emailService: EmailService,
    ) {
    }

    async login(input: LoginInput): Promise<LoginOtpRequiredView> {
        const user = await this.usersService.validateCredentials(input.email, input.password);

        const otpCode = await this.otpService.requestChallenge(user.id);

        await this.emailService.sendOtp({
            to: user.email,
            code: otpCode,
        });

        return {
            message: "Se envio un codigo de unico uso al correo registrado.",
        };
    }

    async verify(input: VerifyOtpInput): Promise<AuthenticatedView> {
        const isOtpValid = await this.otpService.verifyChallenge(input);
        if (!isOtpValid) {
            throw new UnauthorizedError("El código de verificación es inválido o ha expirado.");
        }

        const user = await userService.findUserByEmail(input.email);
        if (!user) {
            throw new UnauthorizedError("No se pudo completar la autenticación.");
        }
        const accessToken = this.tokenService.signAccessToken({
            sub: user.id,
            type: "access",
        });

        return {
            accessToken,
            tokenType: "Bearer",
        };
    }
}

