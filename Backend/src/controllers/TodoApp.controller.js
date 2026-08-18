import TodoAppModel from "../Model/Todomodeljs";
import UserModel from "../Model/user.model.js";
import SessionModel from "../Model/session.model.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const TodoApp = async (req, res) => {
  try {
    const { title } = req.body;

    const Todo = await TodoAppModel.create({
      title,
      user: req.user,
    });

    return res.status(201).json({
      message: "Todo Notes create",
      Todo,
    });
  } catch (error) {
    console.log("Todo falied", error);
  }
};

export const EditTodo = async (req, res) => {
  try {
    // Logged-in user ki ID
    const userId = req.user;

    // URL se Todo ki ID
    const todoId = req.params.id;
    // Body se new title
    const { title } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        message: "Title is required",
      });
    }

    // Todo + ownership check
    const todo = await TodoAppModel.findOne({
      _id: todoId,
      user: userId,
    });

    if (!todo) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }

    // Update
    todo.title = title.trim();

    await todo.save();

    return res.status(200).json({
      message: "Todo updated successfully",
      todo,
    });
  } catch (error) {
    console.log("Edit Todo failed:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const TodoDel = async (req, res) => {
  try {
    const userId = req.user;
    const TodoId = req.params.id;

    const todo = await TodoAppModel.findOne({
      _id: TodoId,
      user: userId,
    });

    if (!todo) {
      return res.status(404).json({
        message: "user not Valid",
      });
    }
    await TodoAppModel.findByIdAndDelete({ _id: TodoId, user: userId });

    return res.status(200).json({
      message: "Todo Delete successfuly ",
    });
  } catch (error) {
    console.log("todo Delete error", error);
  }
};

export const CompleteTodo = async (req, res) => {
  try {
    const userId = req.user;
    const TodoId = req.params.id;

    const todo = await TodoAppModel.findOne({
      _id: TodoId,
      user: userId,
    });

    if (!todo) {
      return res.status(401).json({
        message: "Todo not Found",
      });
    }

    todo.complete = !todo.complete;
    await todo.save();

    return res.status(200).json({
      message: "Todo complete successfuly",
    });
  } catch (error) {
    console.log("complete Todo error", error);
  }
};

export const showTodoApp = async (req, res) => {
  const userId = req.user;
  const todo = await TodoAppModel.find({ user: userId });

  return res.status(200).json({
    message: "All Todo App",
    todo,
  });
};

export const getMe = async (req, res) => {
  try {
    const user = await UserModel.findById(req.user).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.log("GET ME ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};