import { CourseModel } from "../db/course.db";
import { ReviewModel } from "../db/review.db";
import { CourseForFrontend } from "../model/course.interface";
import { RegisterBody } from "../model/users.interface";
import { COURSERESPONSE } from "./course.enum";
import { CourseDBService } from "./CourseDBService";
import { ICourseService } from "./interfaces/ICourseService";
import { IUserService } from "./interfaces/IUserService";
import { UserDBService } from "./UserDBService";

/**
 * Singleton service responsible for seeding the database with demo data.
 * Populates courses from an external API and creates a default demo user.
 */
export class fillDatabaseService{
    private static instance: fillDatabaseService;

    // Service instances used to interact with course and user data
    courseService : ICourseService = CourseDBService.getInstance();
    userdbService: IUserService = UserDBService.getInstance();

    // Maximum number of courses to fetch from the external API
    numberOfCourses :number = 100;

    /**
     * Seeds the database with both demo courses and a demo user.
     * Runs both operations concurrently (fire-and-forget).
     */
    public async fillAllDemo(){
        this.FillAllCoursesFromExternalAPI();
        this.fillDemoUser();
    }

    /** Returns the singleton instance, creating it on first call. */
    public static getInstance(): fillDatabaseService {
        if (!this.instance) this.instance = new fillDatabaseService();
        return this.instance;
    }

    /**
     * Registers a hardcoded demo user if one does not already exist.
     * Used to provide a ready-to-use account for testing and demonstrations.
     */
    public async fillDemoUser(){
        const registerBody: RegisterBody = {
            email: "user@email.com",
            password: "ABCd1234",
            name: "user1"
        };
    
        const result = await this.userdbService.registerUser(registerBody);
    }

    /**
     * Fetches courses from the external stats API and persists them to the database.
     * Preserves existing reviews and average ratings for courses already in the DB.
     * Skips any course entries that are missing required fields.
     *
     * @returns COURSE_LOAD_SUCCESS on success, or EXTERNAL_API_ERROR on failure.
     */
    private async FillAllCoursesFromExternalAPI(): Promise<COURSERESPONSE> {
		try {
			const response: Response = await fetch(`https://stats.ftek.se/courses?page=1&items=${this.numberOfCourses}`)
			const data = await response.json();

			// If the API response does not contain a courses array, treat it as an error
			if (!data.courses) return COURSERESPONSE.EXTERNAL_API_ERROR;

			for (const element of data.courses) {
				// Skip elements that are missing required fields
				if (!element.courseCode || !element.courseName|| !element.passRate ) {
					console.error("Invalid course format:", element);
					continue;
				}

				// Look up an existing DB entry to retain its reviews and rating
				const existing = await this.courseService.getCourseByCode(element.courseCode);
				const course: CourseForFrontend = {
					courseCode: element.courseCode,
					courseName: element.courseName,
					program: element.programLong,
					passRate: element.passRate.toFixed(2),
					averageGrade: element.averageGrade.toFixed(2),
                    reviews: existing?.reviews || [],       // preserve existing reviews
					avgRating: existing?.avgRating || 0     // preserve existing average rating
				};

				// Persist the course record along with its associated reviews
				await CourseModel.create({
					courseCode: course.courseCode,
					courseName: course.courseName,
					program: course.program,
					passRate: course.passRate || 0,
					avgRating: course.avgRating,
					averageGrade: course.averageGrade || 0,
					reviews: course.reviews?.map(r => ({
						user: String(r.name),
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