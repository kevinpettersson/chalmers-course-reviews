import express, { Request, Response } from "express";
import { Review, ReviewForFrontend } from "../model/review.interface";
import { authenticateToken } from "../service/auth.service";
import { Message } from "../model/users.interface";
import { COURSERESPONSE } from "../service/course.enum";
import { ICourseService } from "../service/interfaces/ICourseService";
import { IUserService } from "../service/interfaces/IUserService";
import { CourseDBService } from "../service/CourseDBService";
import { UserDBService } from "../service/UserDBService";

const courseService: ICourseService = CourseDBService.getInstance();
const userService: IUserService = UserDBService.getInstance()

export const courseRouter = express.Router();

courseRouter.post("/saveReview", authenticateToken, async (
    req: Request<{}, {}, ReviewForFrontend>,
    res: Response<Message>
) => {
    try {
        const user = (req as any).user;

        // Extract user properties
        const user_id = user.id;

        //how to extract the email from the token
        console.log(user)

        const internalReviewObject: Review = {
            userId: user_id,
            courseCode: req.body.courseCode,
            rating: req.body.rating,
            comment: req.body.comment,
        };

        const courseResponse = await courseService.saveReview(internalReviewObject);

        if (courseResponse === COURSERESPONSE.COURSE_NOT_FOUND) {
            return res.status(404).send({ message: "Course not found." })
        }
        return res.status(200).send({ message: "Successfully submitted review" });

    } catch (e: any) {
        return res.status(500).send(e.message);
    }
});

courseRouter.delete("/deleteReview", authenticateToken, async (
    req: Request<{}, {}, Review>,
    res: Response<Message>
) => {
    try {
        const user = (req as any).user;
        const email = user.email;
        // req.body.user = await userService.getNameByEmail(email)

        const courseResponse = await courseService.deleteReview(req.body);

        if (courseResponse == COURSERESPONSE.COURSE_NOT_FOUND) {
            return res.status(404).send({ message: "Course not found." })
        }
        if (courseResponse == COURSERESPONSE.REVIEW_NOT_FOUND) {
            return res.status(404).send({ message: "Exisitng review not found." })
        }

        return res.status(200).send({ message: "Sucessfully deleted review" })

    } catch (e: any) {
        res.status(500).send(e.message);
    }
});


courseRouter.get("/all", async (req: Request, res: Response) => {
    try {
        const courses = await courseService.getAvailableCourses();
        return res.status(200).send(courses);

    } catch (e: any) {
        return res.status(400).send(e.message);
    }
});

courseRouter.get("/search", async (req: Request, res: Response) => {

    const searchQuery = req.query.q as string;


    try {
        if (!searchQuery || searchQuery.trim() === "") {
            return res.status(400).send("Search query is required");
        }

        // Call the search method in the course service
        const results = await courseService.searchCourseByName(searchQuery);

        if (results.length === 0) {
            return res.status(404).send("No courses found");
        }

        return res.status(200).json(results);

    } catch (e: any) {
        return res.status(500).send(e.message);
    }
});


courseRouter.get("/:code", async (req: Request, res: Response) => {
    const courseCode = req.params.code;
    try {
        if (!courseCode) {
            return res.status(400).send({ content: "Missing course code" });
        }
        if (typeof courseCode != "string") {
            return res.status(400).send({ content: "Invalid course code" });
        }
        const course = await courseService.getCourseByCode(courseCode);
        if (!course) {
            return res.status(400).send({ content: "Missing course code" });
        }
        else {
            return res.status(200).send(course);
        }


    } catch (e: any) {
        return res.status(400).send(e.message);
    }
});




