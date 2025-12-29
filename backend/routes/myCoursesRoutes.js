import express from "express";
import { getMyCourses } from "../controllers/myCoursesController.js";

const router = express.Router();

router.get("/:userId", getMyCourses);

export default router;
