import { Course } from "../model/course.interface";
import { Review } from "../model/review.interface";

export class CourseService {
	private courses: Map<string, Course> = new Map();
	private static instance: CourseService;

	private constructor() {
    	// Added some dummy courses so we can test with postman for now
    	this.courses.set("DIT152", { courseCode: "DIT152", reviews: [], avgRating: 0 });
    	this.courses.set("CS101", { courseCode: "CS101", reviews: [], avgRating: 0 });
	}


	public static getInstance(): CourseService {
		if (!CourseService.instance) {
				CourseService.instance = new CourseService();
		}
		return CourseService.instance;
	}

	public addReview(review : Review): void {
		const course = this.courses.get(review.courseCode);

		if (!course) {
			throw new Error("Failed to submit review, course code not valid.");
		}

		for (let i = 0; i < course.reviews.length; i++) {
			if (course.reviews[i].user == review.user){
				throw new Error("User has already submitted a review.");

			}
		}

		course.reviews.push(review)
		console.log(course?.reviews);
	}

}