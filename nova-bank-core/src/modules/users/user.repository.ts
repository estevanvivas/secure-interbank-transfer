import {User} from "./user.entity";
import {randomUUID} from "crypto";
import {UUID} from "node:crypto";

export class UserRepository {
    private readonly users = new Map<string, User>();

    async create(user: Omit<User, "id" | "createdAt">): Promise<User> {
        const id: UUID = randomUUID();

        const newUser: User = {
            id,
            ...user,
            createdAt: new Date(),
        };

        this.users.set(id, newUser);

        return newUser;
    }

    async findByEmail(email: string): Promise<User | null> {
        for (const user of this.users.values()) {
            if (user.email === email) return user;
        }
        return null;
    }

    async findById(id: string): Promise<User | null> {
        return this.users.get(id) ?? null;
    }
}