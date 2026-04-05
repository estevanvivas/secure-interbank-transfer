import {User} from "../user.entity";
import {UserSummaryView} from "../contracts/user-summary.view";

export class UserSummaryMapper {

    static toView(user: User): UserSummaryView {
        return {
            id: user.id,
            email: user.email,
            isActive: user.isActive,
            createdAt: user.createdAt,
        };
    }

}