import express, { Request, Response } from "express";
import { CourseService } from "../service/course.service";
import { Review } from "../model/review.interface";
import { authenticateToken } from "../service/auth.service";
import { Message } from "../model/users.interface";
import { COURSERESPONSE } from "../service/course.enum";
import e from "express";

const courseService = CourseService.getInstance();

export const courseRouter = express.Router();

courseRouter.post("/saveReview", authenticateToken, async (
    req: Request<{}, {}, Review>,
    res: Response<Message>
) => {
    try {
        const courseResponse = await courseService.saveReview(req.body);
        
        if(courseResponse == COURSERESPONSE.COURSE_NOT_FOUND){
            return res.status(404).send({message: "Course not found."})
        }
        if(courseResponse == COURSERESPONSE.REVIEW_NOT_FOUND){
            return res.status(404).send({message: "Exisitng review not found."})
        }
        res.status(200).send({ message: "Successfully submitted review" });

    } catch (e: any) {
        res.status(500).send(e.message);
    }
});



courseRouter.delete("/deleteReview", authenticateToken, async (
    req: Request<{}, {}, Review>,
    res: Response<Message>
) => {
    try {
        const courseResponse = await courseService.deleteReview(req.body);

        if(courseResponse == COURSERESPONSE.COURSE_NOT_FOUND){
            return res.status(404).send({message: "Course not found."})
        }
        if(courseResponse == COURSERESPONSE.REVIEW_NOT_FOUND){
            return res.status(404).send({message: "Exisitng review not found."})
        }

        res.status(200).send({ message: "Sucessfully deleted review" })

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

courseRouter.get("/:code", async (req: Request, res: Response) => {
    const courseCode = req.params.code;
    try {
        if (!courseCode) {
            return res.status(400).send({ content: "Missing course code" });
        }
        if (typeof courseCode != "string") {
            return res.status(400).send({ content: "Invalid course code" });
        }
        const courseResponse = await courseService.getCourseByCode(courseCode);
        if (courseResponse == COURSERESPONSE.COURSE_NOT_FOUND) {
            return res.status(400).send({ content: "Missing course code" });
        }
        else {
            return res.status(200).send(courseResponse);
        }


    } catch (e: any) {
        return res.status(400).send(e.message);
    }
});