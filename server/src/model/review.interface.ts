

//usage for frontend
export interface ReviewForFrontend  {
    name : string;
    courseCode : string;
    rating : number;
    comment : string;
}

//database usage
export interface Review {
    userId : string;
    courseCode : string;
    rating : number;
    comment : string;
}