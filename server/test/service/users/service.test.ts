import { describe, expect, it, test, beforeEach } from "vitest";
import { RegisterBody } from "../../../src/model/users.interface";
import { UsersService } from "../../../src/service/users.service";


//registerUser tests
test("registerUser that should work", async () => {
    const user: RegisterBody = {
        "email": "user2@email.com",
        "password": "ABCd1234",
        "name": "user1"
    };

    const service = UsersService.getInstance()
    service.registerUser(user)

    const allUsers = service.getAllUsers();

    expect(user).toBeOneOf(allUsers)

    

});

test("registerUser will not add the user, wrong password", () => {
    const user: RegisterBody = {
        "email": "user2@email.com",
        "password": "",
        "name": "user1"
    };

    const service = UsersService.getInstance()

    service.registerUser(user)

    const allUsers = service.getAllUsers();

    expect(user).not.toBeOneOf(allUsers)



});