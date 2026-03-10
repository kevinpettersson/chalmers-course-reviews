//database usage
export interface Review {
    userId : string;
    courseCode : string;
    rating : number;
    comment : string;
}


//usage for frontend
export interface ReviewForFrontend  {
    userId? : string;
    name : string;
    courseCode : string;
    rating : number;
    comment : string;
}

