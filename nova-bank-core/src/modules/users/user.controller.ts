import {Request, Response} from "express";
import {UsersService} from "./user.service";
import {CreateUserInput} from "./contracts/create-user.input";

export class UserController {
    constructor(
        private usersService: UsersService,
    ) {
    }

    create = async (
        req: Request<{}, {}, CreateUserInput>,
        res: Response,
    ) => {
        const createdUser = await this.usersService.createUser(req.body);
        return res.status(201).json(createdUser);
    };
}

