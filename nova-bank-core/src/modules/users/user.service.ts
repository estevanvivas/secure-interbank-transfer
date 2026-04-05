import {UserRepository} from "./user.repository";
import {UserSummaryView} from "./contracts/user-summary.view";
import {UserSummaryMapper} from "./mappers/user-summary.mapper";
import {CreateUserInput} from "./contracts/create-user.input";
import {ConflictError} from "../../shared/errors/conflict.error";
import {BcryptPasswordHasher} from "../auth/services/bcrypt-password-hasher";
import {UnauthorizedError} from "../../shared/errors/unauthorized.error";


export class UsersService {
    constructor(
        private repository: UserRepository,
        private passwordHasher: BcryptPasswordHasher = new BcryptPasswordHasher(),
    ) {
    }

    async createUser(input: CreateUserInput): Promise<UserSummaryView> {
        await this.checkEmailUniqueness(input.email);

        const passwordHash = await this.passwordHasher.hash(input.password);

        const createdUser = await this.repository.create({
            email: input.email,
            passwordHash,
            isActive: true,
        });

        return UserSummaryMapper.toView(createdUser);
    }

    async validateCredentials(email: string, password: string): Promise<UserSummaryView> {
        const found = await this.repository.findByEmail(email);

        if (!found) {
            throw new UnauthorizedError("Credenciales invalidas");
        }

        const isPasswordValid = await this.passwordHasher.compare(password, found.passwordHash);
        if (!isPasswordValid) {
            throw new UnauthorizedError("Credenciales invalidas");
        }

        if (!found.isActive) {
            throw new UnauthorizedError("Usuario inactivo");
        }

        return UserSummaryMapper.toView(found);
    }

    private async checkEmailUniqueness(email: string): Promise<void> {
        const existingUser = await this.repository.findByEmail(email);

        if (existingUser) {
            throw new ConflictError("Ya existe un usuario con ese email");
        }
    }

    public findUserByEmail(email: string): Promise<UserSummaryView | null> {
        return this.repository.findByEmail(email);
    }
}