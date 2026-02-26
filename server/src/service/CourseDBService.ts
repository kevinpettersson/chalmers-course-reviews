import { Course, CourseWithReviews } from "../model/course.interface";
import { Review } from "../model/review.interface";
import { COURSERESPONSE } from "./course.enum";
import { ICourseService } from "./interfaces/ICourseService";
import { CourseModel } from "../db/course.db";
import { Op } from "sequelize";
import { ReviewModel } from "../db/review.db";
import { sequelize } from "../db/conn";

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

        const demoCourses: Course[] = [
            { courseCode: 'DAT064', courseName: 'Machine Oriented Programming', program: 'SDS', passRate: 0, averageGrade: 1, reviews: [] },
            { courseCode: 'MMGD30', courseName: 'Linear Algebra', program: 'DASDA', passRate: 0, averageGrade: 4, reviews: [] },
            { courseCode: 'DIT154', courseName: 'Discrete Mathematics', program: 'ADAS', passRate: 3, averageGrade: 5, reviews: [] },
        ];
        // add demo courses
        for (const course of demoCourses) {
            await CourseModel.create({
                courseCode: course.courseCode,
                courseName: course.courseName,
                program: course.program,
                passRate: course.passRate,
                averageGrade: course.averageGrade,
            });
        }
        console.log('Demo courses initialized.');
    }

    async searchCourseByName(searchInput: string): Promise<Course[]> {
        // this is needed for the tests to work
        // SQLite (in-memory) dosen't have PostgreSQL specifik operator 'iLike'
        const operator = sequelize.getDialect() === 'sqlite' ? Op.like : Op.iLike;

        const courses = await CourseModel.findAll({
            where: { 
                courseName: {
                    [operator]: `%${searchInput}%` 
                } 
            },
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

            /*reviews: c.reviews?.map(r => ({
                user: String(r.user),
                courseCode: c.courseCode,   
                rating: r.rating,
                comment: r.comment
            })) || [] */
        }));
    }

    async getCourseByCode(courseCode: string): Promise<Course | undefined> {
        const course = await CourseModel.findOne({
            where: { courseCode: `${courseCode}` },
            include: [{ model: ReviewModel, as: 'reviews' }]
        });

        if (!course) return undefined;

        // map the CourseModel instance from the DB to a Course object.
        return {
            courseCode: course.courseCode,
            courseName: course.courseName,
            program: course.program,
            passRate: course.passRate,
            averageGrade: course.averageGrade,

            reviews: course.reviews?.map(r => ({
                user: String(r.user),
                courseCode: course.courseCode,   
                rating: r.rating,
                comment: r.comment
            })) || [],
        };
    }

    async getAvailableCourses(): Promise<Course[]> {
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

            reviews: c.reviews?.map(r => ({
                user: String(r.user),
                courseCode: c.courseCode,   
                rating: r.rating,
                comment: r.comment
            })) || []
        }));
    }

    async saveReview(review: Review): Promise<COURSERESPONSE | void> {
        // check if the course exists
        const course = await CourseModel.findOne({ where: { courseCode: review.courseCode } });

        if (!course) return COURSERESPONSE.COURSE_NOT_FOUND;

        //check if user already has a review for this course
        const existingReview = await ReviewModel.findOne({
            where: {
                user: review.user,
                c_id: course.id
            }
        });

        if (existingReview) {
            // update exisitng review
            await existingReview.update({
                user: existingReview.user,
                comment: review.comment,
                rating: review.rating
            });
            
        } else {
            // create a new review
            await ReviewModel.create({
                user: review.user,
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
                user: review.user,
                c_id: course.id
            }
        });

        if (!existingReview) return COURSERESPONSE.REVIEW_NOT_FOUND;

        // otherwise delete the review
        await existingReview.destroy();

        return COURSERESPONSE.SUCC;
    }
}