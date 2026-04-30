import { Router } from "express";

const subscriptionsRouter = Router();

//Path => /app/v1/subscriptions/{/, :id, users/:id, :id/cancel, upcoming-renewals}

subscriptionsRouter.get("/", (req, res) => {
    res.send({
        title: "Subscriptions",
        message: "Subscriptions route"
    });
});

subscriptionsRouter.get("/:id", (req, res) => {
    const { id } = req.params;
    res.send({
        title: "Subscription",
        message: `Subscription with ID ${id} requested`
    });
});

subscriptionsRouter.post("/", (req, res) => {
    res.send({
        title: "Subscription",
        message: "Subscription created"
    });
});

subscriptionsRouter.put("/:id", (req, res) => {
    const { id } = req.params;
    res.send({
        title: "Subscription",
        message: `Subscription with ID ${id} updated`
    });
});

subscriptionsRouter.delete("/:id", (req, res) => {
    const { id } = req.params;
    res.send({
        title: "Subscription",
        message: `Subscription with ID ${id} deleted`
    });
});

subscriptionsRouter.get("/users/:id", (req, res) => {
    const { id } = req.params;
    res.send({
        title: "User Subscriptions",
        message: `Subscriptions for user with ID ${id} requested`
    });
});

subscriptionsRouter.put(":id/cancel", (req, res) => {
    const { id } = req.params;
    res.send({
        title: "Cancel Subscription",
        message: `Subscription with ID ${id} cancelled`
    });
});

subscriptionsRouter.put("/upcoming-renewals", (req, res) => {
    res.send({
        title: "Upcoming Renewals",
        message: "Upcoming subscription renewals requested"
    });
});

export default subscriptionsRouter;