import { Review } from "./review.interface";

export interface Course {
    courseCode : string;
    courseName : string;
    passRate   : number;
    averageGrade: number;
}
export interface CourseWithReviews extends Course {
    reviews: Review[];
    avgRating: number;
}
