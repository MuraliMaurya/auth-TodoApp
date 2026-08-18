import express from "express";
import router from "./routers/auth.routes.js";
import cookieParser from "cookie-parser";
import cors from 'cors'
import TodoRouter from "./routers/Todo.routes.js";
const app = express();
app.use(express.json());
app.use(cookieParser())

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);


app.get("/", (req, res) => {
  res.send("hello TODO APP!");
});

app.use('/api',router)
app.use('/api',TodoRouter)

export default app;
