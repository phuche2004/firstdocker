import { Express } from "express";
import userRouter from "./user.route"; // Update import to match default export

const mainv1Routes = (app: Express): void => {
  const version = "/api/v1";
  app.use(`${version}/user`, userRouter);
};

export default mainv1Routes;
