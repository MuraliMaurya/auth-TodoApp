import express from "express";

import {
  ForgetPassword,
  login,
  logoutUser,
  Register,
  resetPassword,
  testEmail,
  verifyEmail,
  verifyForgotOTP,
} from "../controllers/auth.controller.js";
import { CompleteTodo, EditTodo, showTodoApp, TodoApp, TodoDel } from "../controllers/TodoApp.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/Register", Register);
router.post("/sendMail", testEmail);
router.post("/verify-Email", verifyEmail);

router.post("/login", login);
router.post("/forgot-password", ForgetPassword);

router.post("/verify-forgot-password", verifyForgotOTP);

router.post("/resetPassword", resetPassword);

router.post("/logout", logoutUser);


export default router;
