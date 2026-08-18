import jwt from "jsonwebtoken";
import UserModel from "../Model/user.model.js";
import SessionModel from "../Model/session.model.js";

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "Authorization header missing",
      });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access token missing",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const id = decoded.id;

    const user = await UserModel.findById(id);

    if (!user) {
      return res.status(403).json({
        success: false,
        message: "User not registered",
      });
    }

    const session = await SessionModel.findOne({
      userId: id,
      revoked: false,
    });

    if (!session) {
      return res.status(401).json({
        success: false,
        message: "Session expired or user logged out",
      });
    }

    req.user = decoded.id;

    next();
  } catch (error) {
    console.log("AUTH ERROR:", error);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired access token",
    });
  }
};

export default authMiddleware;
