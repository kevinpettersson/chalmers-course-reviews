import { Course, CourseWithReviews } from "../model/course.interface";
import { Review } from "../model/review.interface";

export class CourseService {
	private courses: Map<string, CourseWithReviews> = new Map();
	private static instance: CourseService;
	private numberOfCourses: number = 100; // cant be over 3897

	private constructor() {
		this.getCoursesFromExternalAPI();
	}
	public getCourseByCode(courseCode: string): CourseWithReviews | null {
		return this.courses.get(courseCode) || null;
	}
	public getAvailableCourses(): CourseWithReviews[] {
		return Array.from(this.courses.values());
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

		const index = course.reviews.findIndex(r => r.user === review.user);

		if ( index !== -1){
			throw new Error("User has already submitted a review for this course.");
		}

		course.reviews.push(review)
	}

	public editReview(review : Review): void {
		const course = this.courses.get(review.courseCode);

		if (!course) {
			throw new Error("Failed to edit review, course not found.");
		}

		const index = course.reviews.findIndex(r => r.user === review.user);

		if ( index === -1) {
			throw new Error("No original review found for this course");
		}

		course.reviews[index] = review;
	}
	public getCoursesByProgram(program: string): CourseWithReviews[] {
		return Array.from(this.courses.values()).filter(course => course.program.toLowerCase().includes(program.toLowerCase()));
	}
	public getCoursesByName(name: string): CourseWithReviews[] {
		return Array.from(this.courses.values()).filter(course => course.courseName.toLowerCase().includes(name.toLowerCase()));
	}



	public deleteReview(review : Review): void {
		const course = this.courses.get(review.courseCode);

		if(!course) {
			throw new Error("Failed to delete course, course not found")
		}
		
		const index = course.reviews.findIndex(r => r.user == review.user)
		if(index == -1) {
			throw new Error("No original review found for this course")
		}

		course.reviews.splice(index, 1)
	}

	public getAllCourses(): Course[] {
		return Array.from(this.courses.values());
	}
	public addCustomCourse(course: Course): void {
		this.courses.set(course.courseCode, { ...course, reviews: [], avgRating: 0 });
	}

	private addSpecificCourse(courseCode: string): void { //ADDs the course to the list
		fetch(`https://stats.ftek.se/courses?search=${courseCode}`)
			.then(response => response.json())
			.then(data => {
				const element = data.array[0];
				if (element) {
					const existing = this.courses.get(element.courseCode);
					const course: CourseWithReviews = {
						courseCode: element.courseCode,
						courseName: element.courseName,
						program: element.programLong,
						passRate: element.passRate,
						averageGrade: element.averageGrade,
						reviews: existing?.reviews || [],
						avgRating: existing?.avgRating || 0
					};
					this.courses.set(course.courseCode, course); // replaces existing course but keeps reviews
				}
			});
	}
	
	private getCoursesFromExternalAPI(): void {
		fetch(`https://stats.ftek.se/courses?page=1&items=${this.numberOfCourses}`)
			.then(response => response.json())
			.then(data => {
				(data.courses || []).forEach((element: { courseCode: string; courseName: any; programLong: any; passRate: any; averageGrade: any; }) => {
					const existing = this.courses.get(element.courseCode);
					const course: CourseWithReviews = {
						courseCode: element.courseCode,
						courseName: element.courseName,
						program: element.programLong,
						passRate: element.passRate,
						averageGrade: element.averageGrade,
						reviews: existing?.reviews || [],
                        avgRating: existing?.avgRating || 0
					};
					this.courses.set(course.courseCode, course);
				});
			})
			.catch(error => {
				console.error("Error fetching courses:", error);
			});
	}
}

