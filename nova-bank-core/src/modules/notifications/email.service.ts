import {SendOtpInput} from "./contracts/send-otp.input";

export class EmailService {
    async sendOtp(input: SendOtpInput): Promise<void> {
        console.log(`[OTP] to=${input.to} code=${input.code}`);
    }
}
