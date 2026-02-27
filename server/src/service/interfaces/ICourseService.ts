import { Course, CourseWithReviews } from "../../model/course.interface"
import { Review } from "../../model/review.interface"
import { COURSERESPONSE } from "../course.enum"


export interface ICourseService {
    searchCourseByName(searchInput: string): Promise<Course[]>
   // getCourseByCode(courseCode: string): Promise<Course | undefined>

    getAvailableCourses(): Promise<Course[]>

    saveReview(review: Review): Promise<COURSERESPONSE | void> 
    deleteReview(review: Review): Promise<COURSERESPONSE | void> 

    getCourseByCode(courseCode: string): Promise<CourseWithReviews | undefined>
}