import { expect, test, beforeEach } from "vitest";
import { RegisterBody } from "../../src/model/users.interface";
import { UserDBService } from "../../src/service/UserDBService";
import { IUserService } from "../../src/service/interfaces/IUserService";
import { sequelize } from "../../src/db/conn";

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

    const service: IUserService = UserDBService.getInstance();

    await service.registerUser(user);

    // get all users in db
    const name:string = await service.getNameByEmail(user.email)
    expect(name).toBe(user.name) 

});

test("registerUser will not add the user, wrong password", async () => {
    const user: RegisterBody = {
        "email": "user2@email.com",
        "password": "",
        "name": "user1"
    };

    const service: IUserService = UserDBService.getInstance()

    await service.registerUser(user);
    const name:string = await service.getNameByEmail(user.email)

    expect(name).toBe("")

});