import { expect, test } from "vitest";
import { UserBody } from "../../src/model/users.interface";
import SuperTest from "supertest";
import { app } from "../../src/start";


const request = SuperTest(app);

test("End-to-end test, login", async () => {
    const user: UserBody = {
        "email": "user@email.com",
        "password": "ABCd1234"
      };
    
    const res = await request.post("/auth/login").send(user);
    expect(res.statusCode).toEqual(200)
    const token = res.body.content;
    expect(token).toBeUndefined
    });
