import { Router } from "express";

const usersRouter = Router();

//Path => /app/v1/users/{/, :id, :id/update, :id/delete}

usersRouter.get("/", (req, res) => {
    res.send({
        title: "Users",
        message: "Users route"
    });
});

usersRouter.get("/:id", (req, res) => {
    const { id } = req.params;
    res.send({
        title: "User",
        message: `User with ID ${id} requested`
    });
});

usersRouter.put("/:id", (req, res) => {
    const { id } = req.params;
    res.send({
        title: "User",
        message: `User with ID ${id} updated`
    });
});

usersRouter.delete("/:id", (req, res) => {
    const { id } = req.params;
    res.send({
        title: "User",
        message: `User with ID ${id} deleted`
    });
});

export default usersRouter;