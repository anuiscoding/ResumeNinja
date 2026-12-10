const express = require('express');

const authMiddleware = require("../middleware/auth.middleware")
const interviewController = require("../controller/interview.controller")
const upload = require("../middleware/file.middleware")

const interviewRouter = express.Router();


/**
 * @route Post /api/interview/
 * @description This route is used to generate an interview report for a candidate based on their resume, self-description, and the job description. It takes in the candidate's resume, self-description, and the job description as input and returns an interview report that includes a match score, technical questions, behavioral questions, skill gaps, and a preparation plan for the candidate.
 * @access Private
 */
interviewRouter.post('/', authMiddleware.authUser, upload.single('resume'), interviewController.generateInterviewReportController);

module.exports = interviewRouter;