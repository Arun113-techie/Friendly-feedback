import express from "express"
import { getResponse, getResults } from "../Controllers/ResponseController.js";

const responseRouter = express.Router();

responseRouter.post("/response",getResponse);
responseRouter.post("/results",getResults);

export {responseRouter}