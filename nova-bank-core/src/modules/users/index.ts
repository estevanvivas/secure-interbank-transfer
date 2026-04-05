import {UsersService} from "./user.service";
import {UserRepository} from "./user.repository";
import {UserController} from "./user.controller";
import {createUsersRoutes} from "./user.routes";

const userRepository = new UserRepository();

export const userService = new UsersService(userRepository);
const usersController = new UserController(userService);

export const usersRoutes = createUsersRoutes(usersController);
