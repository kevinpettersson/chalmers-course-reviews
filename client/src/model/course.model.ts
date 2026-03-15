export interface Review{
    userId : string 
    name : string;
    courseCode : string;
    rating : number;
    comment : string;
}

export interface Course {
    courseCode : string;
    courseName : string;
    program    : string;
    passRate   : number;
    averageGrade: number;
}

export interface CourseWithReviews extends Course{
    reviews: Review[];
    avgRating: number;
}