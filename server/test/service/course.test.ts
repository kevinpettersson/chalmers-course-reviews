import { describe, expect, it, test, beforeEach } from "vitest";
import { CourseService,  } from "../../src/service/course.service.ts";
import { app } from "../../src/start.ts";
import request from "supertest";
import { Review } from "../../src/model/review.interface.ts";
import { UserBody } from "../../src/model/users.interface";

const review: Review = {
  courseCode: "TEST123",
  user: "felix",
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

test("If a course is added to the list then it should be in the list", async () => {
    const courseService = CourseService.getInstance();
    await courseService.addCustomCourse(course);
    const courses = await courseService.getAllCourses();
    expect(courses.some((c) => c.courseCode === course.courseCode)).toBeTruthy();
    courseService.getCoursesByName("Test Course").forEach((c) => {
        expect(c.courseName).toEqual("Test Course");
    });
    courseService.getCoursesByProgram("Test Program").forEach((c) => {
        expect(c.program).toEqual("Test Program");
    });
});


describe("Course API", () => {
  it("should get all courses", async () => {
    const res = await request(app).get("/course/getall");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("should return 401 for token", async () => {
    const res = await request(app)
      .post("/course/addReview")
      .send({}); // Missing required fields
    expect(res.statusCode).toBe(401);
  });
});

test("login", async () => {
  const user: UserBody = {
      "email": "user@email.com",
      "password": "ABCd1234"
    };
  
  const res = await request(app).post("/auth/login").send(user);
  expect(res.statusCode).toEqual(200)
  const token = res.body.content;
  expect(token).toBeUndefined
  });



 
  
test("If a review is added to course then it should be in the list of reviews", async () => {
  
const courseService = CourseService.getInstance();
    
    await courseService.addCustomCourse(course);
    courseService.addReview(review);
    const addedCourse = courseService.getCourseByCode("TEST123")
    
    expect(addedCourse?.reviews).toContainEqual(review)
    const userReview = addedCourse?.reviews.find(r => r.user == "felix")
    expect(userReview?.rating).toEqual(0)
  });


test("Error result, if a you add more than one review to a course give error", async () => {
  const courseService = CourseService.getInstance();
  
  await courseService.addCustomCourse(course);
  courseService.addReview(review);
  expect(() => courseService.addReview(review)).toThrow();
});

test("Error result, can´t add a review on non existing course", async () => {
  const courseService = CourseService.getInstance();

  expect(() => courseService.addReview(reviewWrong)).toThrow();
});




