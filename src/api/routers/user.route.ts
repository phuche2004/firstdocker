import { Router } from "express";
import { index, registerJobSeeker, login } from "../controller/user.controller";
import { validateRegisterUser, validateLoginUser } from "../middleware/auth.middleware";
import { handleChangePassword } from "../controller/password.controller";
import {
    handleForgotPassword,
    handleResetPassword,
} from "../controller/forgotPassword.controller";
import { validateChangePassword } from "../middleware/password.middleware";
import {
    validateForgotPassword,
    validateResetPassword,
} from "../middleware/forgotPassword.middleware";
import passport from "../../config/passport.config";
import { googleAuthCallback } from "../controller/googleAuth.controller";

const router: Router = Router();

// Remove /user from here since we'll define it in index.router.ts
router.get("/", index);

router.post("/auth/register", validateRegisterUser, registerJobSeeker);

router.post("/auth/login", validateLoginUser, login);

// Google OAuth routes
router.get(
  "/auth/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
    session: false,
  })
);

router.get(
  "/auth/google/callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: "/auth/login/failed",
  }),
  googleAuthCallback
);

// Change password
router.put("/auth/change-password", validateChangePassword, handleChangePassword);

// Forgot password - Send OTP
router.post("/auth/forgot-password", validateForgotPassword, handleForgotPassword);

// Reset password with OTP
router.post("/auth/reset-password", validateResetPassword, handleResetPassword);

export default router;