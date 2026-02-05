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
				courseCode: "123",
				courseName: "123",
				program: "sds",
				passRate: 0,
				averageGrade: 0
			}
		)

	}
	public getCourseByCode(courseCode: string): CourseWithReviews | undefined {
		return this.courses.get(courseCode);
	}
	
	public getAvailableCourses(): Course[] {
		return Array.from(this.courses.values()).map(c => this.stripCourse(c));
	}

	public static getInstance(): CourseService  {
		if (!CourseService.instance) {
				CourseService.instance = new CourseService();
		}
		return CourseService.instance;
	}
	
	
	
	public async saveReview(review : Review) : Promise<COURSERESPONSE | void> {
		const course = this.courses.get(review.courseCode);

		if (!course) {
			return COURSERESPONSE.COURSE_NOT_FOUND;
		}

		const index = course.reviews.findIndex( r => r.user == review.user)
		
		if(index !== -1){
			course.reviews[index] = review;		// update exisitng entry
		} else {
			course.reviews.push(review)			// create new entry
		}
	}

	public async deleteReview(review : Review): Promise<COURSERESPONSE | void> {
		const course = this.courses.get(review.courseCode);
		if(!course) {
			return COURSERESPONSE.COURSE_NOT_FOUND;
		}
		
		const index = course.reviews.findIndex(r => r.user == review.user)
		if(index == -1) {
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

	private getCoursesFromExternalAPI(): COURSERESPONSE{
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
				//console.error("Error fetching courses:", error);
				//return COURSERESPONSE.EXTERNAL_API_ERROR
			});
			return COURSERESPONSE.COURSE_LOAD_SUCCESS;
	}

	public clear(): void {
  		this.courses.clear(); // remove all courses and reviews
	}

}

