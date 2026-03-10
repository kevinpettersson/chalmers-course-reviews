import axios from "axios";
const URL : string = import.meta.env.VITE_BASE_URL;
const API_URL : string = URL + '/course';
export interface Review{
    id? : string 
    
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

export async function fetchCourses(): Promise<CourseWithReviews[] | null> {
    try {
        const response = await axios.get(API_URL + `/all`);
        return response.data;
    } catch (err: any) {
        if (err.response) {
            console.error('Server error:', err.response.data);
        } else if (err.request) {
            console.error('No response received', err.request);
        } else {
            console.error('Error', err.message);
        }
        return null;
    }
}

export async function getCourse(code: string): Promise<CourseWithReviews | null> {
    try {
        const response = await axios.get(API_URL + `/${code}`);
        console.log(response.data)
        return response.data;
    } catch (err: any) {
        if (err.response) {
            console.error('Server error:', err.response.data);
        } else if (err.request) {
            console.error('No response received', err.request);
        } else {
            console.error('Error', err.message);
        }
        return null;
    }
}

export async function getCourseByName(userInput:string):Promise<Course[]| null> {

    try {
        const response = await axios.get(API_URL + "/search" + `?q=${userInput}`);
        console.log(response.data)
        
        return response.data;

    } catch (err: any) {
        if (err.response) {
            console.error('Server error:', err.response.data);
        } else if (err.request) {
            console.error('No response received', err.request);
        } else {
            console.error('Error', err.message);
        }
        return null;
    }
    
}



