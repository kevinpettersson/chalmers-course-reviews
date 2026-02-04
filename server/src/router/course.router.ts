import express, { Request, Response } from "express";
import { CourseService } from "../service/course.service";
import { Review } from "../model/review.interface";
import { authenticateToken } from "../service/auth.service";
import { Message } from "../model/users.interface";
import { COURSERESPONSE } from "../service/course.enum";
import e from "express";

const courseServiceOrErr = CourseService.getInstance();
let courseService: CourseService | null = null;
let err: COURSERESPONSE | null = null;
if (courseServiceOrErr instanceof CourseService) {
    courseService = courseServiceOrErr;
} else {
    err = courseServiceOrErr;
    console.error("CourseService failed to initialize:", courseServiceOrErr);
}

const errHandler = (resp: COURSERESPONSE, res: Response<Message>): Response<Message> => {
    switch (resp) {
        case COURSERESPONSE.EXTERNAL_API_ERROR:
            return res.status(503).send({ content: "Failed to fetch courses from external API" });
        case COURSERESPONSE.COURSE_NOT_FOUND:
            return res.status(404).send({ content: "Course not found" });
        case COURSERESPONSE.COURSE_LOAD_SUCCESS:
            return res.status(200).send({ content: "Course loaded successfully" });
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


        if (courseService) {
        courseService.saveReview(review);
        return res.status(200).send({content: "Successfully submitted review"});

        } else{
            checkERROR(err, res);
        }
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
        if (courseService) {
        courseService.saveReview(review);
        return res.status(200).send({content: "Successfully updated review"});
        }else{
            checkERROR(err, res);
        }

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

        const review: Review = {
            user: user.email,
            courseCode,
            rating,
            text
        };
        if(courseService){
        const status = await courseService.deleteReview(review);
        return res.status(200).send({content: "Sucessfully deleted review"})
        }else {
            checkERROR(err, res);
        }
    } catch (e : any) {
        return res.status(500).send(e.message);
    }
});


courseRouter.get("/all" , async (req: Request, res: Response) => {
    try {
        if (courseService) {
            const courses = await courseService.getAvailableCourses();
            return res.status(200).send(courses);
        }else{
            checkERROR(err, res);
        }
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
        if (courseService) {
            const course = courseService.getCourseByCode(courseCode);
            return res.status(200).send(course);
        } else {
            checkERROR(err, res);
        }
    } catch (e: any) {
        return res.status(400).send(e.message);
    }
});