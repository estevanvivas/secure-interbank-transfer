import {OtpRepository} from "./otp.repository";
import {OtpService} from "./otp.service";
import {userService} from "../users";

const otpRepository = new OtpRepository();

export const otpService = new OtpService(otpRepository, userService);

