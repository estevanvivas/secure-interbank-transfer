import {Router} from "express";
import {UserController} from "./user.controller";
import {CreateUserInput, createUserInputSchema} from "./contracts/create-user.input";
import {validateBody} from "../../shared/middleware/validate.middleware";

export const createUsersRoutes = (
    controller: UserController,
) => {
    const router = Router();

    router.post<{}, {}, CreateUserInput>(
        "/",
        validateBody(createUserInputSchema),
        controller.create,
    );

    return router;
};

