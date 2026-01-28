import { Review } from "./review.interface";

export interface Course {
    courseCode : number;
    reviews    : Review[];
    avgRating  : number;
}