import express, { Request, Response } from "express";
import { CourseService } from "../service/course.service";
import { Course } from "../model/course.interface";
import { Review } from "../model/review.interface";
import { authenticateToken } from "../service/auth.service";
import { Message } from "../model/users.interface";

const courseService = CourseService.getInstance();

export const courseRouter = express.Router();
courseRouter.use(authenticateToken); // run authenticateToken before every router call


courseRouter.post("/addReview", async (
    req: Request<{}, {}, Review>,
    res: Response<Message>
) => {

    try {
        const user = (req as any).user
        if (!user){
            return res.status(401).send({content: "Unauthorized"})
        }

        const {courseCode, rating, text} = req.body as Partial<Review>;
        if( !courseCode || rating == null || !text){
            return res.status(400).send({content: "Missing required fields"});
        }

        const review: Review = { 
            user: (user as any).email, 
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