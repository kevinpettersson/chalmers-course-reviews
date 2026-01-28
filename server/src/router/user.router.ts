import express, { Request, Response } from "express";
import { UsersService } from "../service/users.service";

const usersService = new UsersService();

export const courseRouter = express.Router();