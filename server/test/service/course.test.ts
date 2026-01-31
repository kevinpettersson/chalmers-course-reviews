import { describe, expect, it, test } from "vitest";
import { CourseService,  } from "../../src/service/course.service.ts";
import { app } from "../../src/start.ts";
import request from "supertest";

test("If a course is added to the list then it should be in the list", async () => {
    const course = {
        courseCode: "TEST123",
        courseName: "Test Course",
        program: "Test Program",
        passRate: 75,
        averageGrade: 3.5
    };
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
