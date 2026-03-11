import { Course, CourseForFrontend } from "../model/course.interface";
import { Review } from "../model/review.interface";
import { COURSERESPONSE } from "./course.enum";
import { ICourseService } from "./interfaces/ICourseService";
import { CourseModel } from "../db/course.db";
import { Op } from "sequelize";
import { ReviewModel } from "../db/review.db";
import { sequelize } from "../db/conn";
import { UserModel } from "../db/user.db";
import { UserDBService } from "./UserDBService";

export class CourseDBService implements ICourseService {
    private static instance: CourseDBService;

    public static getInstance(): CourseDBService {
        if (!this.instance) this.instance = new CourseDBService();
        return this.instance;
    }

    private constructor() {
    }

    // TEMPORARY demo courses to test the db
    public async initialize(): Promise<void> {

        try {
            const demoCourses: Course[] = [
                { courseCode: 'DAT064', courseName: 'Machine Oriented Programming', program: 'SDS', passRate: 0, averageGrade: 1},
                { courseCode: 'MMGD30', courseName: 'Linear Algebra', program: 'DASDA', passRate: 0, averageGrade: 4},
                { courseCode: 'DIT154', courseName: 'Discrete Mathematics', program: 'ADAS', passRate: 3, averageGrade: 5},
            ];
            // add demo courses
            for (const course of demoCourses) {
                await CourseModel.upsert({
                    courseCode: course.courseCode,
                    courseName: course.courseName,
                    program: course.program,
                    passRate: course.passRate || 0,
                    averageGrade: course.averageGrade || 0,
                });
            }
            console.log('Demo courses initialized.');
        } catch (error) {
            console.error("Error initializing demo courses:", error);
        }


    }

    /**
     * Searches the database for courses whose name or course code 
     * partially matches the search string.
     * 
     * @param searchInput The search string used to match course names and course codes.
     * @returns An array of courses that matches the search string.
     */
    async searchCourseByName(searchInput: string): Promise<CourseForFrontend[]> {
        // this is needed for the tests to work
        // SQLite (in-memory) dosen't have PostgreSQL specifik operator 'iLike'
        const operator = sequelize.getDialect() === 'sqlite' ? Op.like : Op.iLike;

        // finds entries in the db that either match the course name or the course code.
        const courses = await CourseModel.findAll({
            where: { 
                [Op.or]: [
                    {
                        courseName: {
                            [operator]: `%${searchInput}%` 
                        } 
                    },
                    {
                        courseCode: {
                            [operator]: `%${searchInput}%`
                        }
                    }
                ] 
            }
        });

        // map the CourseModel instances from the DB to a Course object.
        return courses.map(c => ({
            courseCode: c.courseCode,
            courseName: c.courseName,
            program: c.program,
            passRate: c.passRate,
            averageGrade: c.averageGrade,

        }));
    }

    /**
     * Retrieves a course by its course code.
     * 
     * @param courseCode - The course code string used to identify a course.
     * @returns A course object togheter with its associated reviews.
     */
    async getCourseByCode(courseCode: string): Promise<CourseForFrontend | undefined> {
        const course = await CourseModel.findOne({
            where: { courseCode: `${courseCode}` },
            include: [
                {
                    model: ReviewModel,
                    as: "reviews",
                    include: [
                        { model: UserModel, as: "user", attributes: ["id", "name"] },
                    ],
                },
            ],
        });

        if (!course) return undefined;

        const reviews: Array<{
            userId : string 
            name: string;
            courseCode: string;
            rating: number;
            comment: string ;
            averageGrade: number ;
        }> = [];

        for (const r of course.reviews ?? []) {
            const name = await UserDBService.getInstance().getNameById(r.user_id);
            const userId = r.user_id ?? "";

            reviews.push({
                userId: userId, 
                name,
                courseCode: course.courseCode,
                rating: r.rating,
                comment: r.comment ?? "",
                averageGrade: course.averageGrade ?? "",
            });
        }

        // map the CourseModel instance from the DB to a Course object.
        return {
            courseCode: course.courseCode,
            courseName: course.courseName,
            program: course.program,
            passRate: course.passRate,
            averageGrade: course.averageGrade,
            reviews: reviews,
        };
    }

    /**
     * Retrieves all available courses.
     * 
     * @returns An array of all available courses togheter with its associated reviews.
     */
    async getAvailableCourses(): Promise<CourseForFrontend[]> {
        const courses = await CourseModel.findAll({
            include: [{ model: ReviewModel, as: 'reviews' }]
        });

        // map the CourseModel instances from the DB to a Course object.
        return courses.map(c => ({
            courseCode: c.courseCode,
            courseName: c.courseName,
            program: c.program,
            passRate: c.passRate,
            averageGrade: c.averageGrade,
            reviews: []
        }));
    }

    /**
     * Saves a review for a course.
     * 
     * If the user has already submitted a review for the course, the existing
     * review is updated. Otherwise, a new review is created.
     * 
     * @param review - The review object to be stored or updated in the database.
     * @returns A COURSERESPONSE enum if the course or user was not found, otherwise returns nothing.
     */
    async saveReview(review: Review): Promise<COURSERESPONSE> {
        // check if the course exists

        const course = await CourseModel.findOne({ where: { courseCode: review.courseCode } });

        if (!course) return COURSERESPONSE.COURSE_NOT_FOUND;


        const user = await UserModel.findOne({ where: { id: review.userId } });

        // maybe add more enums here instead
        if (!user) return COURSERESPONSE.REVIEW_NOT_FOUND;



        //check if user already has a review for this course
        const existingReview = await ReviewModel.findOne({
            where: {
                user_id: user.id,
                c_id: course.id
            }
        });

        if (existingReview) {
            // update exisitng review
            await existingReview.update({
                user_id: existingReview.user_id,
                comment: review.comment,
                rating: review.rating
            });

        } else {
            // create a new review
            await ReviewModel.create({
                user_id: review.userId,
                c_id: course.id,
                comment: review.comment,
                rating: review.rating
            });
        }

        return COURSERESPONSE.SUCC;
    }

    /**
     * Deletes a review for a course only if the requesting user is the owner of that review
     * 
     * @param review - The review object representing the review to be deleted from the database.
     * @returns A COURSERESPONE enum if the course or review was not found, otherwise a COURSERESPONSE.SUCC.
     */
    async deleteReview(review: Review): Promise<COURSERESPONSE> {
        // check if the course exists
        const course = await CourseModel.findOne({
            where: { courseCode: review.courseCode }
        });

        if (!course) return COURSERESPONSE.COURSE_NOT_FOUND;

        //check if user already has a review for this course
        const existingReview = await ReviewModel.findOne({
            where: {
                user_id: review.userId,
                c_id: course.id
            }
        });

        if (!existingReview) return COURSERESPONSE.REVIEW_NOT_FOUND;

        await existingReview.destroy();

        return COURSERESPONSE.SUCC;
    }
}