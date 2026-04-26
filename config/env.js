import { config } from "dotenv";

const NODE_ENV = process.env.NODE_ENV || "development";

config({ path: `.env.${NODE_ENV}.local` });

export const { PORT } = process.env;
const DB_URI = process.env.DB_URI;
export { NODE_ENV, DB_URI };