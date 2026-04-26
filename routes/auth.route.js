import { Router } from "express";

const authRouter = Router();

authRouter.post("/signup", (req, res) => {
    res.send({
        title: "Signup",
        message: "Signup successful"
    });
});

authRouter.post("/login", (req, res) => {
    res.send({
        title: "Login",
        message: "Login successful"
    });
});

authRouter.post("/logout", (req, res) => {
    res.send({
        title: "Logout",
        message: "Logout successful"
    });
});

export default authRouter;