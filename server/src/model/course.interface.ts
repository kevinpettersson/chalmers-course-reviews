import { Review, ReviewForFrontend } from "./review.interface";

export interface Course {
    courseCode : string;
    courseName : string;
    program    : string;
    passRate?   : number;
    averageGrade?: number;
    reviews: Review[];
    avgRating?: number;
}


export interface CourseWithReviews {
    courseCode : string;
    courseName : string;
    program    : string;
    passRate?   : number;
    averageGrade?: number;
    reviews: ReviewForFrontend[];
    avgRating?: number;
}

