import express from "express";

import {
  CompleteTodo,
  EditTodo,
  getMe,
  showTodoApp,
  TodoApp,
  TodoDel,
} from "../controllers/TodoApp.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const TodoRouter = express.Router();

// TodoApp

TodoRouter.post("/AddTodo", authMiddleware, TodoApp);
TodoRouter.put("/EditTodo/:id", authMiddleware, EditTodo);
TodoRouter.delete("/TodoDelete/:id", authMiddleware, TodoDel);
TodoRouter.patch("/completeTodo/:id", authMiddleware, CompleteTodo);

TodoRouter.get("/Todo-App", authMiddleware, showTodoApp);

TodoRouter.get('/get-me',authMiddleware,getMe)

export default TodoRouter;
