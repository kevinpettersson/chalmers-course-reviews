import {expect, test } from "vitest";
import { app } from "../../src/start.ts";
import request from "supertest";
import { RegisterBody, UserBody } from "../../src/model/users.interface";
import { verifyToken } from "../../src/service/auth.service.ts";
import { COURSERESPONSE } from "../../src/service/course.enum.ts";
import { CourseService } from "../../src/service/course.service.ts";



//register tests
test("register that should work", async () => {
    const user: RegisterBody = {
        "email": "user1@email.com",
        "password": "ABCd1234",
        "name": "user1"
    };
    const res = await request(app).post("/auth/register").send(user);
    expect(res.statusCode).toEqual(201)
   // expect(res.body).toHaveProperty("content")
    //expect(res.body).toEqual({ "content": "succ" })
});


test("register with empty passoword", async () => {
    const user: RegisterBody = {
        "email": "user1@email.com",
        "password": "",
        "name": "user1"
    };
    const res = await request(app).post("/auth/register").send(user);
    expect(res.statusCode).toEqual(400)
    //expect(res.body).toHaveProperty("content")
    //expect(res.body).toEqual({ "content": "Bad Input parameters" })
});

test("register with a user already registered", async () => {
    const user: RegisterBody = {
        "email": "user@email.com",
        "password": "ABCd1234",
        "name":"user1"
        
    };
    const res = await request(app).post("/auth/register").send(user);
    expect(res.statusCode).toEqual(409)
    //expect(res.body).toHaveProperty("content")
    //expect(res.body).toEqual({ "content": "User already exists" })
});


//login tests

test("login that should work", async () => {
    const user: UserBody = {
        "email": "user@email.com",
        "password": "ABCd1234"
    };

    const res = await request(app).post("/auth/login").send(user);
    expect(res.statusCode).toEqual(200)
    expect(res.body).toHaveProperty("content")
    expect(res.body).toEqual(
        expect.objectContaining({
            content: expect.any(String)
        })
    )
    const decodedData = verifyToken(res.body.content);
    expect(decodedData.email).toEqual(user.email);
});

test("login with empty password, should return 403", async () => {
    const user: UserBody = {
        "email": "user@email.com",
        "password": ""
    };
    const res = await request(app).post("/auth/login").send(user);
    //expect(res.body).toEqual({ "content": "Bad Input parameters" })
    expect(res.statusCode).toEqual(403)
});


test("login with the wrong credentials, should return 401", async () => {
    const user: UserBody = {
        "email": "user@email.com",
        "password": "ABCd12341"
    };
    const res = await request(app).post("/auth/login").send(user);
    //expect(res.body).toEqual({ "content": "Incorrect password or username" })
    expect(res.statusCode).toEqual(401)
});