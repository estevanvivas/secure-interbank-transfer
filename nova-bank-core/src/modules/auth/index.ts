import {AuthController} from "./auth.controller";
import {createAuthRoutes} from "./auth.routes";
import {AuthService} from "./services/auth.service";
import {userService} from "../users";
import {otpService} from "../otp";
import {TokenService} from "./services/token.service";
import {emailService} from "../notifications";


export const tokenService = new TokenService();
const authService = new AuthService(userService, otpService, tokenService, emailService);
const authController = new AuthController(authService);

export const authRoutes = createAuthRoutes(authController);

