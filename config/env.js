import { config } from "dotenv";

const NODE_ENV = process.env.NODE_ENV || "development";

config({ path: `.env.${NODE_ENV}.local` });

export const { PORT } = process.env;
const DB_URI = process.env.DB_URI;
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN;
export { NODE_ENV, DB_URI, JWT_SECRET, JWT_EXPIRES_IN };