import express, { Request, Response } from "express";
import { CourseService } from "../service/course.service";
import { Course } from "../model/course.interface";
import { Review } from "../model/review.interface";
import { authenticateToken } from "../service/auth.service";
import { Message } from "../model/users.interface";

const courseService = CourseService.getInstance();

export const courseRouter = express.Router();

courseRouter.post("/addReview", authenticateToken,async (
    req: Request<{}, {}, Review>,
    res: Response<Message>
) => {
    try {
       const user = (req as any).user
        
        const {courseCode, rating, text } = req.body;

        if( !courseCode || rating == null || !text){
            return res.status(400).send({content: "Missing required fields"});
        }

        const review: Review = { 
            user,// user.email, 
            courseCode, 
            rating, 
            text 
        };

        courseService.addReview(review);
        
        return res.status(200).send({content: "Successfully submitted review"});
    } catch (e: any) {
        return res.status(400).send(e.message);
    }
});

courseRouter.put("/editReview", authenticateToken, async (
    req: Request<{}, {}, Review>,
    res: Response<Message>
) => {
    try {
        const user = (req as any).user

        const { courseCode, rating, text } = req.body;

        if( !courseCode || rating == null || !text){
            return res.status(400).send({content: "Missing required fields"});
        }

        const review: Review = { 
            user: user.email, 
            courseCode, 
            rating, 
            text 
        };

        courseService.editReview(review);
        
        return res.status(200).send({content: "Successfully updated review"});
    } catch (e: any) {
        return res.status(400).send({content: e.message});
    }
});

courseRouter.delete("/deleteReview", authenticateToken, async(
    req: Request <{},{}, Review>,
    res: Response <Message>
) => {
    try {
        const user = (req as any).user;
        const {courseCode, rating, text} = req.body;

        if(!courseCode) {
            return res.status(400).send({content: "Course not found"});
        }

        const review: Review = {
            user: user.email,
            courseCode,
            rating,
            text
        };

        courseService.deleteReview(review)
        return res.status(200).send({content: "Sucessfully deleted a review"})
    } catch (e : any) {
        return res.status(400).send(e.message);
    }
});


courseRouter.get("/getall" , async (req: Request, res: Response) => {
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
        const course = courseService.getCourseByCode(courseCode);
        if (!course) {
            return res.status(404).send({ content: "Course not found" });
        }
        return res.status(200).send(course);
    } catch (e: any) {
        return res.status(400).send(e.message);
    }
});