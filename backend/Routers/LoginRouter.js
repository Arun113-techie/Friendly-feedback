import express from "express";
import { Login, register } from "../Controllers/LoginController.js";

const loginRouter = express.Router();

loginRouter.post("/register",register)
loginRouter.post("/login",Login)

export {loginRouter};