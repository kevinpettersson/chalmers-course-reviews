import { expect, test, beforeEach } from "vitest";
import { CourseDBService } from "../../src/service/CourseDBService";
import { Review } from "../../src/model/review.interface";
import { Course } from "../../src/model/course.interface";
import { sequelize } from "../../src/db/conn";
import { ICourseService } from "../../src/service/interfaces/ICourseService";
import { CourseModel } from "../../src/db/course.db";

beforeEach(async () => {
  // Drop and recreate all tables
  await sequelize.sync({ force: true });
});

const course: Course = {
  courseCode: "TEST123",
  courseName: "Test Course",
  program: "Test Program",
  passRate: 75,
  averageGrade: 3.5,
  reviews: [],
};

const review: Review = {
  user: "test@mail.com",
  courseCode: "TEST123",
  rating: 2,
  comment: "Love this course"
};

test("If a course is added to the db then it should be in the list of search results", async () => {
  const courseService: ICourseService = CourseDBService.getInstance();

  await CourseModel.create({
    courseCode: course.courseCode,
    courseName: course.courseName,
    program: course.program,
    passRate: course.passRate,
    averageGrade: course.averageGrade,
  });

  const courses = await courseService.getAvailableCourses();

  const coursesByName = await courseService.searchCourseByName(course.courseName);

  // check that one of the returned course names matches
  expect(coursesByName.map(c => c.courseName)).toContain(course.courseName);
});

// saveReview TESTS

test("Test if a review is saved at a valid course", async () => {
  const courseService: ICourseService = CourseDBService.getInstance();

  await CourseModel.create({
    courseCode: course.courseCode,
    courseName: course.courseName,
    program: course.program,
    passRate: course.passRate,
    averageGrade: course.averageGrade,
  });

  await courseService.saveReview(review);

  const storedCourse = await courseService.getCourseByCode(course.courseCode);
  expect(storedCourse?.reviews).toHaveLength(1);

  const savedReview = storedCourse?.reviews?.[0];
  expect(savedReview?.comment).toEqual(review.comment);
  expect(savedReview?.rating).toEqual(review.rating);
})

// deleteReview TESTS

test("Test if a saved review is deleted correctly", async () => {
  const courseService: ICourseService = CourseDBService.getInstance();

  await CourseModel.create({
    courseCode: course.courseCode,
    courseName: course.courseName,
    program: course.program,
    passRate: course.passRate,
    averageGrade: course.averageGrade,
  });

  await courseService.saveReview(review);

  const storedCourse = await courseService.getCourseByCode(course.courseCode);
  expect(storedCourse?.reviews).toHaveLength(1);
  expect(storedCourse?.reviews[0]).toEqual(review);

  await courseService.deleteReview(review);

  // Refetch the course to check the updated state
  const updatedCourse = await courseService.getCourseByCode(course.courseCode);
  expect(updatedCourse?.reviews).toHaveLength(0);
})