import { Course } from "../model/course.interface";
import { Review } from "../model/review.interface";
import { COURSERESPONSE } from "./course.enum";
import { ICourseService } from "./interfaces/ICourseService";
import { CourseModel } from "../db/course.db";
import { Op } from "sequelize";

export class CourseDBService implements ICourseService {

    async searchCourseByName(searchInput: string): Promise<Course[]> {
        /*
        return CourseModel.findAll({
            where: {
                courseName: {
                    [Op.iLike]: `%${searchInput}%`
                }
            }
        });
        */
       throw new Error("Method not implemented.");

    }
    getCourseByCode(courseCode: string): Promise<Course | undefined> {
        throw new Error("Method not implemented.");
    }
    getAvailableCourses(): Promise<Course[]> {
        throw new Error("Method not implemented.");
    }

    async saveReview(review: Review): Promise<COURSERESPONSE | void> {
        
    }
    async deleteReview(review: Review): Promise<COURSERESPONSE | void> {
        throw new Error("Method not implemented.");
    }
}