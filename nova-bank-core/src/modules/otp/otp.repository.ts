import { randomUUID } from "crypto";
import {OtpChallenge} from "./otp-challenge.entity";

export class OtpRepository {

    private challenges = new Map<string, OtpChallenge>();

    async create(
        data: Omit<OtpChallenge, "id" | "createdAt">
    ): Promise<OtpChallenge> {

        const challenge: OtpChallenge = {
            id: randomUUID(),
            createdAt: new Date(),
            ...data,
        };

        this.challenges.set(challenge.id, challenge);

        return challenge;
    }

    async findActiveByUser(userId: string) {

        for (const challenge of this.challenges.values()) {
            if (
                challenge.userId === userId &&
                !challenge.consumed
            ) {
                return challenge;
            }
        }

        return null;
    }

    async markAsConsumed(id: string): Promise<void> {
        const challenge = this.challenges.get(id);

        if (challenge) {
            challenge.consumed = true;
        }
    }

    async consumeActiveByUser(userId: string): Promise<void> {
        for (const challenge of this.challenges.values()) {
            if (challenge.userId === userId && !challenge.consumed) {
                challenge.consumed = true;
            }
        }
    }

}