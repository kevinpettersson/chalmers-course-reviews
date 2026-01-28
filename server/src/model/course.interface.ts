import { Review } from "./review.interface";

export interface Course {
    courseCode : string;
    reviews    : Review[];
    avgRating  : number;
}