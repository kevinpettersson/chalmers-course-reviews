import { describe, expect, it, test, beforeEach, beforeAll } from "vitest";
import { CourseService,  } from "../../src/service/course.service.ts";
import { app } from "../../src/start.ts";
import request from "supertest";
import { Review } from "../../src/model/review.interface.ts";

const courseService = CourseService.getInstance();

let token = "";

const review: Review = {
  courseCode: "TEST123",
  user: "user1@email.com",
  rating: 0,
  text: "Bad"
};
const reviewWrong: Review = {
  courseCode: "BAD123",
  user: "felix",
  rating: 1,
  text: "Bad"
};
const course = {
  courseCode: "TEST123",
  courseName: "Test Course",
  program: "Test Program",
  passRate: 75,
  averageGrade: 3.5,
  reviews: [],
  avgRating: 2
};

beforeAll(async () => {
   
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
});



describe("Course API", () => {
  it("should get all courses", async () => {
    const res = await request(app).get("/course/all");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("get one course enpoint", async () => {
if(courseService){
    await courseService.addCustomCourse(course);}

    const res = await request(app).get("/course/" + "TEST123");
    expect(res.statusCode).toBe(200);
  }
  );

  it("should return 401 for token", async () => {
    const res = await request(app)
      .post("/course/saveReview")
      .send({}); // Missing required fields
    expect(res.statusCode).toBe(401);
  });
});

test("Submitting a valid review for a course that exists", async () => {
  courseService.addCustomCourse(course);
  const res = await request(app)
    .post("/course/saveReview")
    .set("token", `${token}`)
    //.set("Authorization", `Bearer ${token}`)
    .send(review)
  expect(res.statusCode).toBe(200);
});

 test("Submitting a valid review for a course that dosen't exist", async () => {
  const res = await request(app)
    .post("/course/saveReview")
    .set("token", `${token}`)
    //.set("Authorization", `Bearer ${token}`)
    .send(review)
  expect(res.statusCode).toBe(401);
});