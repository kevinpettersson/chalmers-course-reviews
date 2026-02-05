import { describe, expect, it, test, beforeEach, beforeAll } from "vitest";
import { CourseService } from "../../../src/service/course.service";
import { Review } from "../../../src/model/review.interface";
import { CourseWithReviews } from "../../../src/model/course.interface";
import { COURSERESPONSE } from "../../../src/service/course.enum";

const courseService = CourseService.getInstance();

const course: CourseWithReviews = {
  courseCode: "TEST123",
  courseName: "Test Course",
  program: "Test Program",
  passRate: 75,
  averageGrade: 3.5,
  reviews: [],
  avgRating: 2
};

const review: Review = {
  user: "test@mail.com",
  courseCode: "TEST123",
  rating: 2,
  text: "Love this course"
};

// Clear the list of courses before each test.
beforeEach(async () => {
  courseService.clear()
})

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

// saveReview TESTS

test("Test if a review is saved at a valid course", async () => {
  await courseService.addCustomCourse(course);

  await courseService.saveReview(review);

  const storedCourse = courseService.getCourseByCode(course.courseCode);

  expect(storedCourse?.reviews).toHaveLength(1);
  expect(storedCourse?.reviews[0]).toEqual(review);
})

// deleteReview TESTS

test("Test if a saved review is deleted correctly", async () => {
  await courseService.addCustomCourse(course);

  await courseService.saveReview(review);

  const storedCourse = courseService.getCourseByCode(course.courseCode);

  expect(storedCourse?.reviews).toHaveLength(1);
  expect(storedCourse?.reviews[0]).toEqual(review);

  await courseService.deleteReview(review)
  expect(storedCourse?.reviews).toHaveLength(0);
})