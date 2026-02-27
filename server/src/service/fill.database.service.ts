/*
import { CourseModel } from "../db/course.db";
import { ReviewModel } from "../db/review.db";
import { Course, CourseWithReviews } from "../model/course.interface";
import { RegisterBody } from "../model/users.interface";
import { COURSERESPONSE } from "./course.enum";
import { CourseDBService } from "./CourseDBService";
import { ICourseService } from "./interfaces/ICourseService";
import { IUserService } from "./interfaces/IUserService";
import { UserDBService } from "./UserDBService";

export class fillDatabaseService{
    private static instance: fillDatabaseService;
    courseService : ICourseService = CourseDBService.getInstance();
    userdbService: IUserService = UserDBService.getInstance();
    numberOfCourses :number = 100;
    public async fillAllDemo(){
        this.FillAllCoursesFromExternalAPI();
        this.fillDemoUser();
    }
     public static getInstance(): fillDatabaseService {
            if (!this.instance) this.instance = new fillDatabaseService();
            return this.instance;
        }
    

    public async fillDemoUser(){
        const registerBody: RegisterBody = {
        email: "user@email.com",
        password: "ABCd1234",
        name: "user1"
    };
    
    const result = await this.userdbService.registerUser(registerBody);


    }
    private async FillAllCoursesFromExternalAPI(): Promise<COURSERESPONSE> {
		try {
			const response: Response = await fetch(`https://stats.ftek.se/courses?page=1&items=${this.numberOfCourses}`)
			const data = await response.json();

			if (!data.courses) return COURSERESPONSE.EXTERNAL_API_ERROR;

			for (const element of data.courses) {
				// Check element has the right format
				if (!element.courseCode || !element.courseName|| !element.passRate ) {
					console.error("Invalid course format:", element);
					continue;
				}
				const existing = await this.courseService.getCourseByCode(element.courseCode);
				const course: CourseWithReviews = {
					courseCode: element.courseCode,
					courseName: element.courseName,
					program: element.programLong,
					passRate: element.passRate.toFixed(2),
					averageGrade: element.averageGrade.toFixed(2),
                    reviews: existing?.reviews || [],
					avgRating: existing?.avgRating || 0
				};
			await CourseModel.create({
					courseCode: course.courseCode,
					courseName: course.courseName,
					program: course.program,
					passRate: course.passRate,
					avgRating: course.avgRating,
					averageGrade: course.averageGrade,
				 reviews: course.reviews.map(r => ({
				user: String(r.user),
				courseCode: course.courseCode,   
				rating: r.rating,
				comment: r.comment
			})) as unknown as ReviewModel[]
				});
			}
			console.log("Fetch courses from external API successful");
			return COURSERESPONSE.COURSE_LOAD_SUCCESS;
		} catch (err: any) {
			console.error("Error fetching courses:", err);
			return COURSERESPONSE.EXTERNAL_API_ERROR
		}
	} 

}



*/