import express from 'express';
import cookieParser from 'cookie-parser';
import { PORT, NODE_ENV } from './config/env.js';
import authRouter from './routes/auth.route.js';
import usersRouter from './routes/users.route.js';
import subscriptionsRouter from './routes/subscriptions.route.js';
import dbConnection from './database/db.js';
import errorMiddleware from './middleware/error.middleware.js';
import cookieParser from 'cookie-parser';


const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use("/app/v1/auth", authRouter);
app.use("/app/v1/users", usersRouter);
app.use("/app/v1/subscriptions", subscriptionsRouter);
app.use(errorMiddleware);

app.get('/', (req, res) => {
  res.send('Started the server.');
});

app.listen(PORT, async() => {
  console.log(`Server is running on port ${PORT} in ${NODE_ENV} mode`);
  await dbConnection();
});

export default app;