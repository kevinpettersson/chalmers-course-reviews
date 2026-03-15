import type { CourseWithReviews, Course } from "@/model/course.model";
import axios from "axios";
const URL : string = import.meta.env.VITE_BASE_URL;
const API_URL : string = URL + '/course';


/**
 * Fetches all available courses including review metadata.
 * @returns Array of courses, or null if the request fails.
 */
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

/**
 * Fetches a single course by course code.
 * @param code Course code used to identify the course.
 * @returns Course data with reviews, or null if not found/request fails.
 */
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

/**
 * Searches courses by name.
 * @param userInput Search text entered by the user.
 * @returns Matching courses, or null if the request fails.
 */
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



