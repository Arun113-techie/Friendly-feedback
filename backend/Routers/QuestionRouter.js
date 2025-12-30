import express from "express";
import multer from "multer";
import { addQuestion, deleteQuestion, fetchQuestion, singleQuestion } from "../Controllers/questionController.js";
import { auth } from "../middleware/auth.js";

const storage = multer.diskStorage({
    destination : "./uploads",
    filename : (req,file,cb) => {
        return cb(null,file.originalname)
    }
});

const uploads = multer({storage});
const questionRouter = express.Router();
questionRouter.post("/question",auth,uploads.array("image"),addQuestion);
questionRouter.get("/fetch",auth,fetchQuestion);
questionRouter.post("/delete",deleteQuestion);
questionRouter.post("/single",singleQuestion);

export {questionRouter};

