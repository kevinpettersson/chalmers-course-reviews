import { Review, ReviewForFrontend } from "./review.interface";


//database usage
export interface Course {
    courseCode : string;
    courseName : string;
    program    : string;
    passRate?   : number;
    averageGrade?: number;
    reviews: Review[];
    avgRating?: number;
}

//frontend usage
export interface CourseForFrontend {
    courseCode : string;
    courseName : string;
    program    : string;
    passRate?   : number;
    averageGrade?: number;
    reviews?: ReviewForFrontend[];
    avgRating?: number;
}

