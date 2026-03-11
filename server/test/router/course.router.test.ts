import { describe, expect, it, test, beforeEach, beforeAll } from "vitest";
import { CourseDBService  } from "../../src/service/CourseDBService.ts";
import { app } from "../../src/start.ts";
import request from "supertest";
import { Review } from "../../src/model/review.interface.ts";
import { ICourseService } from "../../src/service/interfaces/ICourseService.ts";
import { sequelize } from "../../src/db/conn.ts";
import { CourseModel } from "../../src/db/course.db.ts";

const courseService: ICourseService = CourseDBService.getInstance();

let token = "";
let userId = "";

const review: Review = {
  courseCode: "TEST123",
  userId: "user1@email.com",
  rating: 0,
  comment: "Bad"
};
const reviewWrong: Review = {
  courseCode: "BAD123",       // course dosen't exist in db
  userId: "user1@gmail.com",
  rating: 1,
  comment: "Bad"
};

beforeEach(async () => {
  // Drop and recreate all tables
  await sequelize.sync({ force: true });

  // register then login to aquire a token
  const registerRequest = await request(app)
    .post("/auth/register")
    .send({
      email: "user1@email.com",
      password: "password123A",
      name: "toy"
    });

  expect(registerRequest.statusCode).toBe(201);

  const loginRequest = await request(app)
    .post("/auth/login")
    .send({
      email: "user1@email.com",
      password: "password123A"
    });

  expect(loginRequest.statusCode).toBe(200);
  token = loginRequest.body.token;
  userId = loginRequest.body.id;
});

// GET COURSE/COURSES API TEST

describe("Course API", () => {
  it("should get all courses", async () => {
    
    const res = await request(app).get("/course/all");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("get one course endpoint", async () => {
    await CourseModel.create({
      courseCode: "TEST123",
      courseName: "Test Course",
      program: "Test Program",
      passRate: 75,
      averageGrade: 3.5
    });
    const res = await request(app).get("/course/" + "TEST123");
    expect(res.statusCode).toBe(200);
  });
});

// SAVE REVIEW API TESTS

test("Submitting a review for a course that exists", async () => {
  await CourseModel.create({
      courseCode: "TEST123",
      courseName: "Test Course",
      program: "Test Program",
      passRate: 75,
      averageGrade: 3.5
  });

  const res = await request(app)
    .post("/course/saveReview")
    .set("Authorization", `Bearer ${token}`)
    .send(review)
  expect(res.statusCode).toBe(200);
});

test("Submitting a review for a course that dosen't exist", async () => {
  const res = await request(app)
    .post("/course/saveReview")
    .set("Authorization", `Bearer ${token}`)
    .send(review)
  expect(res.statusCode).toBe(404);
});

// DELETE REVIEW API TESTS 

test("Delete a review for a course that exists", async () => {
  await CourseModel.create({
      courseCode: "TEST123",
      courseName: "Test Course",
      program: "Test Program",
      passRate: 75,
      averageGrade: 3.5
  });

  const review: Review = { courseCode: "TEST123", userId, rating: 0, comment: "Bad" };

  const saveRes = await request(app)
    .post("/course/saveReview")
    .set("Authorization", `Bearer ${token}`)
    .send(review)
  expect(saveRes.statusCode).toBe(200);

  const res = await request(app)
    .delete("/course/deleteReview")
    .set("Authorization", `Bearer ${token}`)
    .send(review)
  expect(res.statusCode).toBe(200);
});

test("Delete a review for a course that dosen't exist", async () => {
  const res = await request(app)
    .delete("/course/deleteReview")
    .set("Authorization", `Bearer ${token}`)
    .send(review)
  expect(res.statusCode).toBe(404);
});
