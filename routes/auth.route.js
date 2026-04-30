import { Router } from "express";
import { sign } from "jsonwebtoken";
import {signUp, logIn, logOut} from "../controllers/auth.controller.js";

//Path => /app/v1/auth/{sign-up, log-in, log-out}

const authRouter = Router();

authRouter.post("/sign-up", signUp);

authRouter.post("/log-in", logIn);

authRouter.post("/log-out", logOut);

export default authRouter;