import { Review } from "./review.interface";

export interface Course {
    courseCode : string;
    courseName : string;
    program    : string;
    passRate   : number;
    averageGrade: number;
    reviews: Review[];
    //avgRating: number;
}


export interface CourseWithReviews extends Course {
    reviews: Review[];
    avgRating: number;
}

