import express from "express";
import cors from "cors";
import db from "./config/database.config.js";
import { resMiddleware } from "./middleware/response.middleware.js";
import StudentRoute from "./route/student.route.js";
import dotenv from "dotenv";
dotenv.config()

const app = express();

app.use(cors());
app.use(express.json());
app.use(resMiddleware);
app.use("/api/students", StudentRoute);

const PORT = process.env.PORT || 9090;

const startServer = async () => {
  try {
    await db.authenticate();
    await db.sync();
    console.log("db connected");
    app.listen(PORT, () => {
      console.log(`app running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log(error.message);
  }
};

startServer();
