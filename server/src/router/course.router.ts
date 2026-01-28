import express, { Request, Response } from "express";
import { CourseService } from "../service/course.service";
import { Course } from "../model/course.interface";
import { Review } from "../model/review.interface";

const courseService = new CourseService();

export const courseRouter = express.Router();