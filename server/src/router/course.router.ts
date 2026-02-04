import express, { Request, Response } from "express";
import { CourseService } from "../service/course.service";
import { Review } from "../model/review.interface";
import { authenticateToken } from "../service/auth.service";
import { Message } from "../model/users.interface";
import { COURSERESPONSE } from "../service/course.enum";
import e from "express";

const courseService = CourseService.getInstance();


const errHandler = (resp: COURSERESPONSE, res: Response<Message>): Response<Message> | void => {
    switch (resp) {
        case COURSERESPONSE.EXTERNAL_API_ERROR:
            return res.status(503).send({ content: "Failed to fetch courses from external API" });
        case COURSERESPONSE.COURSE_NOT_FOUND:
            return res.status(404).send({ content: "Course not found" });
        case COURSERESPONSE.COURSE_LOAD_SUCCESS:
            return;
        default:
            return res.status(500).send({ content: "Unknown error" });
    }
};
const checkERROR = (resp: COURSERESPONSE | null, res: Response<Message>): boolean => {
    if (resp) {
        errHandler(resp, res);
        return true;
    }
    return false;
};

export const courseRouter = express.Router();

courseRouter.post("/saveReview", authenticateToken, async (
    req: Request<{}, {}, Review>,
    res: Response<Message>
) => {
    try {
        const externalError = courseService.getExternalError();
    checkERROR(externalError, res);

        const user = (req as any).user
        
        const {courseCode, rating, text } = req.body;

        if( !courseCode || rating == null || !text){
            return res.status(400).send({content: "Missing required fields"});
        }

        const review: Review = { 
            user,       // user.email, 
            courseCode, 
            rating, 
            text 
        };


        courseService.saveReview(review);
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
        const externalError = courseService.getExternalError();
    checkERROR(externalError, res);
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
        const externalError = courseService.getExternalError();
    checkERROR(externalError, res);
        const user = (req as any).user;
        const {courseCode, rating, text} = req.body;

        const review: Review = {
            user: user.email,
            courseCode,
            rating,
            text
        };
        const status = await courseService.deleteReview(review);
        return res.status(200).send({content: "Sucessfully deleted review"})
       
    } catch (e : any) {
        return res.status(500).send(e.message);
    }
});


courseRouter.get("/all" , async (req: Request, res: Response) => {
    try {
         const externalError = courseService.getExternalError();
        checkERROR(externalError, res);
            const courses = await courseService.getAvailableCourses();
            return res.status(200).send(courses);
       
    } catch (e: any) {
        return res.status(400).send(e.message);
    }
});

courseRouter.get("/:code", async (req: Request, res: Response) => {
    const courseCode = req.params.code;

    try {
         const externalError = courseService.getExternalError();
    checkERROR(externalError, res);
        if (!courseCode) {
            return res.status(400).send({ content: "Missing course code" });
        }
        if (typeof courseCode != "string") {
            return res.status(400).send({ content: "Invalid course code" });
        }
            const course = courseService.getCourseByCode(courseCode);
            return res.status(200).send(course);
        
    } catch (e: any) {
        return res.status(400).send(e.message);
    }
});