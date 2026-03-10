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
            //userId : string 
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

    async saveReview(review: Review): Promise<COURSERESPONSE | void> {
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
    }
    async deleteReview(review: Review): Promise<COURSERESPONSE | void> {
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

        // otherwise delete the review
        await existingReview.destroy();

        return COURSERESPONSE.SUCC;
    }
}