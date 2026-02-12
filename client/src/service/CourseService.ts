import axios from "axios";

const API_URL = 'http://localhost:8080/course';

export interface Course {
    courseCode : string;
    courseName : string;
    program    : string;
    passRate   : number;
    averageGrade: number;
}

export async function fetchCourses(): Promise<Course[]>{
    const response = await axios.get(API_URL + `/all`);
    return response.data;
}

export async function getCourse(code: string): Promise<Course> {
    const response = await axios.get(API_URL + `/${code}`);
    return response.data;
}



