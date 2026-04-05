export interface OtpChallenge {
    id: string;
    userId: string;

    code: string;

    expiresAt: Date;
    consumed: boolean;

    createdAt: Date;
}