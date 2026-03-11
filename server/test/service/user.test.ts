import { expect, test, beforeEach } from "vitest";
import { RegisterBody, UserBody } from "../../src/model/users.interface";
import { UserDBService } from "../../src/service/UserDBService";
import { IUserService } from "../../src/service/interfaces/IUserService";
import { sequelize } from "../../src/db/conn";
import { LOGIN_USER_RESULT, REGISTER_USER_RESULT } from "../../src/service/user.enum";
import { verifyToken } from "../../src/service/auth.service";

beforeEach(async () => {
  // Drop and recreate all tables
  await sequelize.sync({ force: true });
});

const user: RegisterBody = {
        "email": "user2@email.com",
        "password": "ABCd1234",
        "name": "user1"
    };

//registerUser tests --------------
test("registerUser that should work", async () => {
    const service: IUserService = UserDBService.getInstance();

    // get all users in db
    const name = await service.registerUser(user);
    expect(name).toBe(REGISTER_USER_RESULT.SUCC);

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

//loginUser tests --------------

test("loginUser that should work", async () => {
    const service: IUserService = UserDBService.getInstance();
    await service.registerUser(user);
    const logIn: UserBody = {email: user.email, password: user.password};
    await service.loginUser(logIn);

    const name = await service.loginUser(logIn);
    const decode = verifyToken(name as string);
    expect(decode).toHaveProperty("payload");
});

test("loginuser that should not work", async () => {
    const service: IUserService = UserDBService.getInstance();
    await service.registerUser(user);
    const logIn: UserBody = {email: "admin@gmail.se", password: "admin"};
    await service.loginUser(logIn);

    const name = await service.loginUser(logIn);
    expect(name).toBe(LOGIN_USER_RESULT.NO_SUCH_USER);
});

//getNameByEmail tests --------------

test("getNameByEmail that should work", async () => {
    const service: IUserService = UserDBService.getInstance();
    await service.registerUser(user);
    
    const name = await service.getNameByEmail(user.email);
    expect(name).toBe(user.name);
});

test("getNameByEmail that should not work", async () => {
    const service: IUserService = UserDBService.getInstance();
    
    const name = await service.getNameByEmail("unvalid@gmail.se");
    expect(name).toBe("");
});

