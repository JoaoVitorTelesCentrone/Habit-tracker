import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth";
import habitsRoutes from "./routes/habits";
import questionnaireRoutes from "./routes/questionnaire";
import progressRoutes from "./routes/progress";
import badgesRoutes from "./routes/badges";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/habits", habitsRoutes);
app.use("/api/questionnaire", questionnaireRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/badges", badgesRoutes);

app.listen(4000, () => console.log("API rodando na porta 4000"));