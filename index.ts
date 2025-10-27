// QUAN TRỌNG: dotenv.config() phải ở TRƯỚC tất cả imports
import dotenv from "dotenv";
dotenv.config();

// Sau đó mới import các module khác
import express, { Express, Request, Response } from "express";
import * as database from "./src/config/database.config";
import mainv1Routes from "./src/api/routers/index.router";
import passport from "./src/config/passport.config";

database.connect();

const app: Express = express();
const port = process.env.PORT || 8080;

// Add middleware to parse JSON and URL-encoded bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize Passport
app.use(passport.initialize());

mainv1Routes(app);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});