import { expect, test, beforeEach } from "vitest";
import { RegisterBody } from "../../src/model/users.interface";
import { UserDBService } from "../../src/service/UserDBService";
import { IUserService } from "../../src/service/interfaces/IUserService";
import { sequelize } from "../../src/db/conn";
import { UsersService } from "../../src/service/users.service";

beforeEach(async () => {
  // Drop and recreate all tables
  await sequelize.sync({ force: true });
});

//registerUser tests
test("registerUser that should work", async () => {
    const user: RegisterBody = {
        "email": "user2@email.com",
        "password": "ABCd1234",
        "name": "user1"
    };

    const service: IUserService = UsersService.getInstance();

    await service.registerUser(user);

    // get all users in db
    const allUsers = await service.getAllUsers();

    // map to emails
    const allEmails = allUsers.map(u => u.email);

    expect(allEmails).contains(user.email);
});

test("registerUser will not add the user, wrong password", async () => {
    const user: RegisterBody = {
        "email": "user2@email.com",
        "password": "",
        "name": "user1"
    };

    const service: IUserService = UsersService.getInstance()

    await service.registerUser(user);

    const allUsers = await service.getAllUsers();

    const allEmails = allUsers.map(u => u.email);

    expect(allEmails).not.contain(user.email);
});