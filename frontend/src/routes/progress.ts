import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { auth } from "../middleware/auth";
import { calcProgress, calcXP } from "../utils/progress";
const prisma = new PrismaClient();
const router = Router();

router.get("/", auth, async (req, res) => {
    const userId = (req as any).user.userId;
    const habits = await prisma.habit.findMany({ where: { userId }, include: { completions: true } });
    const progress = calcProgress(habits);
    const xp = calcXP(habits);
    res.json({ progress, xp });
});

export default router;