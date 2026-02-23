/*
import { Course, CourseWithReviews } from "../model/course.interface";
import { Review } from "../model/review.interface";
import { COURSERESPONSE } from "./course.enum";

export class CourseService {
	private courses: Map<string, CourseWithReviews> = new Map();
	private static instance: CourseService;
	private numberOfCourses: number = 100; // cant be over 3897


	private constructor() {
		//this.resp = this.loadCourses();

		this.addCustomCourse(
			{
				courseCode: "DAT064",
				courseName: "Machine Oriented Programming",
				program: "sds",
				passRate: 0,
				averageGrade: 1
			}
		)
		this.addCustomCourse(
			{
				courseCode: "MMGD30",
				courseName: "Linear Algebra",
				program: "dasda",
				passRate: 0,
				averageGrade: 4
			}
		)
		this.addCustomCourse(
			{
				courseCode: "DIT154",
				courseName: "Discrete Mathematics",
				program: "adas",
				passRate: 3,
				averageGrade: 5
			}
		)
		this.saveReview({
			courseCode: "DAT064",
			user: "alice",
			rating: 5,
			text: "Great course!"
		});

	}

	public searchCourseByName(searchInput: string): CourseWithReviews[] {
		
		const results: CourseWithReviews[] = [];

		for (const course of this.courses.values()) {
			if (course.courseName.toLowerCase().includes(searchInput.toLowerCase())) {
				results.push(course)
			}
		}

		return results

	}

	public getCourseByCode(courseCode: string): CourseWithReviews | undefined {
		return this.courses.get(courseCode);
	}

	public getAvailableCourses(): Course[] {
		return Array.from(this.courses.values()).map(c => this.stripCourse(c));
	}

	public static getInstance(): CourseService {
		if (!CourseService.instance) {
			CourseService.instance = new CourseService();
		}
		return CourseService.instance;
	}



	public async saveReview(review: Review): Promise<COURSERESPONSE | void> {
		const course = this.courses.get(review.courseCode);

		if (!course) {
			return COURSERESPONSE.COURSE_NOT_FOUND;
		}

		const index = course.reviews.findIndex(r => r.user == review.user)

		if (index !== -1) {
			course.reviews[index] = review;		// update exisitng entry
		} else {
			course.reviews.push(review)			// create new entry
		}
	}

	public async deleteReview(review: Review): Promise<COURSERESPONSE | void> {
		const course = this.courses.get(review.courseCode);
		if (!course) {
			return COURSERESPONSE.COURSE_NOT_FOUND;
		}

		const index = course.reviews.findIndex(r => r.user == review.user)
		if (index == -1) {
			return COURSERESPONSE.REVIEW_NOT_FOUND
		}

		course.reviews.splice(index, 1)
	}

	public getAllCourses(): Course[] {
		return Array.from(this.courses.values());
	}

	private stripCourse(c: CourseWithReviews): Course {
		const { courseCode, courseName, program, passRate, averageGrade } = c;
		return { courseCode, courseName, program, passRate, averageGrade };
	}
	public addCustomCourse(course: Course): void {
		this.courses.set(course.courseCode, { ...course, reviews: [], avgRating: 0 });
	}
	public getCoursesByProgram(program: string): CourseWithReviews[] {
		return Array.from(this.courses.values()).filter(course => course.program.toLowerCase().includes(program.toLowerCase()));
	}
	public getCoursesByName(name: string): CourseWithReviews[] {
		return Array.from(this.courses.values()).filter(course => course.courseName.toLowerCase().includes(name.toLowerCase()));
	}

	private async FillAllCoursesFromExternalAPI(): Promise<COURSERESPONSE> {
		try {
			const response: Response = await fetch(`https://stats.ftek.se/courses?page=1&items=${this.numberOfCourses}`)
			const data = await response.json();
			if (!data.courses) return COURSERESPONSE.EXTERNAL_API_ERROR;

			for (const element of data.courses) {
				// Check element has the right format
				if (!element.courseCode || !element.courseName || !element.programLong || !element.passRate || !element.averageGrade) {
					console.error("Invalid course format:", element);
					continue;
				}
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
			}
			console.log("Fetch courses from external API successful");
			return COURSERESPONSE.COURSE_LOAD_SUCCESS;
		} catch (err: any) {
			console.error("Error fetching courses:", err);
			return COURSERESPONSE.EXTERNAL_API_ERROR
		}
	}

	public clear(): void {
		this.courses.clear(); // remove all courses and reviews
	}

}
*/
