import express, { Request, Response } from "express";
import { Review, ReviewForFrontend } from "../model/review.interface";
import { authenticateToken } from "../service/auth.service";
import { Message } from "../model/users.interface";
import { COURSERESPONSE } from "../service/course.enum";
import { ICourseService } from "../service/interfaces/ICourseService";
import { CourseDBService } from "../service/CourseDBService";

const courseService: ICourseService = CourseDBService.getInstance();

export const courseRouter = express.Router();

/**
 * POST /saveReview
 * Saves or updates a review for a course from the authenticated user.
 * Returns 200 on success, 404 if the course or review context is missing,
 * or 500 on an unexpected server error.
 */
courseRouter.post("/saveReview", authenticateToken, async (
    req: Request<{}, {}, ReviewForFrontend>,
    res: Response<Message>
) => {
    try {
        const user = (req as any).user;

        // Extract user properties
        const user_id = user.payload;

        const internalReviewObject: Review = {
            userId: user_id,
            courseCode: req.body.courseCode,
            rating: req.body.rating,
            comment: req.body.comment,
        };

        const courseResponse = await courseService.saveReview(internalReviewObject);

        if (courseResponse == COURSERESPONSE.COURSE_NOT_FOUND) {
            return res.status(404).send({ message: "Course not found." })
        }else if(courseResponse == COURSERESPONSE.REVIEW_NOT_FOUND) {
            return res.status(404).send({ message: "No already existing review found for the given user. " })
        }
        return res.status(200).send({ message: "Successfully submitted review" });

    } catch (e: any) {
        return res.status(500).send(e.message);
    }
});

/**
 * DELETE /deleteReview
 * Deletes an existing review for a course.
 * Returns 200 on success, 404 if the course or review does not exist,
 * or 500 on an unexpected server error.
 */
courseRouter.delete("/deleteReview", authenticateToken, async (
    req: Request<{}, {}, Review>,
    res: Response<Message>
) => {
    try {
        const courseResponse = await courseService.deleteReview(req.body);

        if (courseResponse == COURSERESPONSE.COURSE_NOT_FOUND) {
            return res.status(404).send({ message: "Course not found." })
        }
        if (courseResponse == COURSERESPONSE.REVIEW_NOT_FOUND) {
            return res.status(404).send({ message: "Existing review not found." })
        }

        return res.status(200).send({ message: "Sucessfully deleted review" })

    } catch (e: any) {
        res.status(500).send(e.message);
    }
});


/**
 * GET /all
 * Fetches all available courses.
 * Returns 200 with courses, or 400 if the request cannot be processed.
 */
courseRouter.get("/all", async (req: Request, res: Response) => {
    try {
        const courses = await courseService.getAvailableCourses();
        return res.status(200).send(courses);

    } catch (e: any) {
        return res.status(400).send(e.message);
    }
});

/**
 * GET /search
 * Searches courses by the query parameter `q`.
 * Returns 200 with matches, 400 if the query is missing,
 * 404 if no courses are found, or 500 on server errors.
 */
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


/**
 * GET /:code
 * Fetches a course by its course code.
 * Returns 200 with the course, 400 for missing or invalid code,
 * 404 if the course is not found, or 500 on server errors.
 */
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
            return res.status(404).send({ content: "Missing course code" });
        }
        else {
            return res.status(200).send(course);
        }

    } catch (e: any) {
        return res.status(500).send(e.message);
    }
});




