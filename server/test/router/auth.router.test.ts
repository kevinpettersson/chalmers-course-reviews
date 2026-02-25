import {beforeAll, beforeEach, expect, test } from "vitest";
import { app } from "../../src/start.ts";
import request from "supertest";
import { RegisterBody, UserBody } from "../../src/model/users.interface.ts";
import { verifyToken } from "../../src/service/auth.service.ts";
import { sequelize } from "../../src/db/conn.ts";

beforeAll(async () => {
  // Drop and recreate all tables
  await sequelize.sync({ force: true });
});

//register tests
test("register that should work", async () => {
    const user: RegisterBody = {
        "email": "user1@email.com",
        "password": "ABCd1234",
        "name": "user1"
    };
    const res = await request(app).post("/auth/register").send(user);
    expect(res.statusCode).toEqual(201)
    expect(res.body).toHaveProperty("message")
    expect(res.body).toEqual({ "message": "succ" })
});


test("register with empty passoword", async () => {
    const user: RegisterBody = {
        "email": "user1@email.com",
        "password": "",
        "name": "user1"
    };
    const res = await request(app).post("/auth/register").send(user);
    expect(res.statusCode).toEqual(400)
    expect(res.body).toHaveProperty("message")
    expect(res.body).toEqual({ "message": "INVALID_PASSWORD_FORMAT" })
});

test("register with a user already registered", async () => {
    const user: RegisterBody = {
        "email": "user@email.com",
        "password": "ABCd1234",
        "name":"user1"
        
    };
    await request(app).post("/auth/register").send(user);
    const res = await request(app).post("/auth/register").send(user);
    expect(res.statusCode).toEqual(409)
    expect(res.body).toHaveProperty("message")
    expect(res.body).toEqual({ "message": "CREDENTIALS_ARE_TAKEN" })
});


//login tests
test("login that should work", async () => {
    const user: UserBody = {
        "email": "user@email.com",
        "password": "ABCd1234"
    };

    const res = await request(app).post("/auth/login").send(user);
    expect(res.statusCode).toEqual(200)
    expect(res.body).toHaveProperty("message")
    expect(res.body).toHaveProperty("token")
    
    expect(res.body).toEqual(
        expect.objectContaining({
            token: expect.any(String)
        })
    )
    const decodedData = verifyToken(res.body.token);
    expect(decodedData.email).toEqual(user.email);
});

test("login with empty password, should return 403", async () => {
    const user: UserBody = {
        "email": "user@email.com",
        "password": ""
    };
    const res = await request(app).post("/auth/login").send(user);
    expect(res.body).toEqual({ "message": "INVALID_PASSWORD_FORMAT" })
    expect(res.statusCode).toEqual(403)
});


test("login with the wrong credentials, should return 401", async () => {
    const user: UserBody = {
        "email": "dosentEXIST@email.com",
        "password": "ABCd12341"
    };
    const res = await request(app).post("/auth/login").send(user);
    expect(res.body).toEqual({ "message": "LOGIN_FAILED" })
    expect(res.statusCode).toEqual(401)
});