import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import vacancyRoutes from "./routes/vacancyRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/vacancies", vacancyRoutes);

app.get("/", (req, res) => {
  res.send("JobFinder Backend ishlamoqda!");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server ${PORT}-portda ishlamoqda`);
  });
};

startServer();
