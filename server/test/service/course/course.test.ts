import { describe, expect, it, test, beforeEach, beforeAll } from "vitest";
import { CourseService } from "../../../src/service/course.service";

const courseService = CourseService.getInstance();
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
  if(courseService){
    await courseService.addCustomCourse(course);
    const courses = await courseService.getAllCourses();
     expect(courses.some((c) => c.courseCode === course.courseCode)).toBeTruthy();
    courseService.getCoursesByName("Test Course").forEach((c) => {
        expect(c.courseName).toEqual("Test Course");
    });
    courseService.getCoursesByProgram("Test Program").forEach((c) => {
        expect(c.program).toEqual("Test Program");
    });
  }else{
    throw new Error("CourseService is not initialized");
  }

});