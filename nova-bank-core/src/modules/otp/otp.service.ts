import {OtpRepository} from "./otp.repository";
import {VerifyOtpInput} from "./contracts/verify-otp.input";
import {randomInt} from "node:crypto";
import {env} from "../../config/env";
import {UsersService} from "../users/user.service";

export class OtpService {
    constructor(
        private repository: OtpRepository,
        private userService: UsersService,
        private challengeTtlMs = env.OTP_TTL_SECONDS * 1000,
    ) {
    }

    async requestChallenge(userId: string): Promise<string> {
        await this.repository.consumeActiveByUser(userId);

        const otpCode = this.generateCode();
        const expiresAt = new Date(Date.now() + this.challengeTtlMs);

        await this.repository.create({
            userId: userId,
            code: otpCode,
            expiresAt,
            consumed: false,
        });

        return otpCode;
    }

    async verifyChallenge(input: VerifyOtpInput): Promise<boolean> {
        const user = await this.userService.findUserByEmail(input.email);
        if (!user) {
            return false;
        }

        const challenge = await this.repository.findActiveByUser(user.id);
        if (!challenge) {
            return false;
        }

        if (challenge.expiresAt.getTime() <= Date.now()) {
            await this.repository.markAsConsumed(challenge.id);
            return false;
        }

        if (challenge.code !== input.code) {
            return false;
        }

        await this.repository.markAsConsumed(challenge.id);
        return true;
    }

    private generateCode(): string {
        return randomInt(0, 1000000).toString().padStart(6, "0");
    }
}