import { expect, test, beforeEach } from "vitest";
import { CourseDBService } from "../../src/service/CourseDBService";
import { Review } from "../../src/model/review.interface";
import { Course } from "../../src/model/course.interface";
import { sequelize } from "../../src/db/conn";
import { ICourseService } from "../../src/service/interfaces/ICourseService";
import { CourseModel } from "../../src/db/course.db";
import { UserModel } from "../../src/db/user.db";
import { COURSERESPONSE } from "../../src/service/course.enum";

beforeEach(async () => {
  // Drop and recreate all tables
  await sequelize.sync({ force: true });
});

async function createCourse(): Promise<void> {
    await CourseModel.create({
    courseCode: course.courseCode,
    courseName: course.courseName,
    program: course.program,
    passRate: course.passRate,
    averageGrade: course.averageGrade,
  });
}

const course: Course = {
  courseCode: "TEST123",
  courseName: "Test Course",
  program: "Test Program",
  passRate: 75,
  averageGrade: 3.5,
};

async function createUser(): Promise<string> {
  const user = await UserModel.create({
    email: "test@mail.com",
    password_hash: "ABC123",
    name: "Tester",
  });
  await user.reload();
  return String(user.id);
}

// searchCourseByName  --------------------------------------

test("If a course is added to the db then it should be in the list of search results", async () => {
  const courseService: ICourseService = CourseDBService.getInstance();
  await createCourse();

  const coursesByName = await courseService.searchCourseByName(course.courseName);
  // check that one of the returned course names matches
  expect(coursesByName.map(c => c.courseName)).toContain(course.courseName);
});

test("If a course a course is not in the db it should not be found", async () => {
  const courseService: ICourseService = CourseDBService.getInstance();
  await createCourse();
  
  const courseByName = await courseService.searchCourseByName("unvalid course");
  expect(courseByName).toHaveLength(0);
});

// searchCourseByCode  --------------------------------------

test("Test if a a course can be searched by code", async() => {
  const courseService: ICourseService = CourseDBService.getInstance();
  await createCourse();

  const courseByCode = await courseService.getCourseByCode(course.courseCode);
  
  expect(courseByCode).toBeDefined();
  expect(courseByCode?.courseCode).toBe("TEST123");
});

test("Test searching on a unvalid course, return unvalid", async() => {
  const courseService: ICourseService = CourseDBService.getInstance();
  await createCourse();

  const courseByCode = await courseService.getCourseByCode("Unvalid");
  
  expect(courseByCode).toBeUndefined();
});

// getAvailableCourses  --------------------------------------

test("Test get all available courses", async() => {
  const courseService: ICourseService = CourseDBService.getInstance();
  await createCourse();
  await CourseModel.create({
    courseCode: "TEST12322",
    courseName: "Test",
    program: "Test Program",
    passRate: 75,
    averageGrade: 3.5,
  })

  const courses = await courseService.getAvailableCourses();
  expect(courses).toHaveLength(2);
});

test("Test get all available courses", async() => {
  const courseService: ICourseService = CourseDBService.getInstance();
  // Should have 0 courses
  const courses = await courseService.getAvailableCourses();
  expect(courses).toHaveLength(0);

  await createCourse();
  await CourseModel.create({
    courseCode: "TEST12322",
    courseName: "Test",
    program: "Test Program",
    passRate: 75,
    averageGrade: 3.5,
  })

  const courses1 = await courseService.getAvailableCourses();
  expect(courses1).toHaveLength(2);
});


// saveReview TESTS --------------------------------------

test("Test if a review is saved at a valid course", async () => {
  const courseService: ICourseService = CourseDBService.getInstance();
  await createCourse();
  const userId = await createUser(); 

  const review: Review = {userId, courseCode: "TEST123",rating: 2,comment: "Love this course"};
  await courseService.saveReview(review);

  const storedCourse = await courseService.getCourseByCode(course.courseCode);
  expect(storedCourse?.reviews).toHaveLength(1);

  const savedReview = storedCourse?.reviews?.[0];
  expect(savedReview?.comment).toEqual(review.comment);
  expect(savedReview?.rating).toEqual(review.rating);
});

test("Test if a review is saved at a unvalid course", async () => {
  const courseService: ICourseService = CourseDBService.getInstance();
  await createCourse;
  const userId = await createUser();

  const review: Review = {userId, courseCode: "UNVALID123", rating: 1, comment: "boo"};
  const result = await courseService.saveReview(review);

  expect(result).toBe(COURSERESPONSE.COURSE_NOT_FOUND);
});

// deleteReview TESTS --------------------------------------

test("Test if a saved review is deleted correctly", async () => {
  const courseService: ICourseService = CourseDBService.getInstance();
  await createCourse();
  const userId = await createUser(); 

  const review: Review = {userId, courseCode: "TEST123",rating: 2,comment: "Love this course"};
  await courseService.saveReview(review);

  const storedCourse = await courseService.getCourseByCode(course.courseCode);
  expect(storedCourse?.reviews).toHaveLength(1);

  const savedReview = storedCourse?.reviews?.[0];
  expect(savedReview?.comment).toEqual(review.comment);
  expect(savedReview?.rating).toEqual(review.rating);

  await courseService.deleteReview(review);

  // Refetch the course to check the updated state
  const updatedCourse = await courseService.getCourseByCode(course.courseCode);
  expect(updatedCourse?.reviews).toHaveLength(0);
});

test("Test delete a review when a user does not have review", async() => {
  const courseService: ICourseService = CourseDBService.getInstance();
  await createCourse();
  const userId = await createUser();

  const review: Review = {userId, courseCode: "TEST123",rating: 2,comment: "Love this course"};
});