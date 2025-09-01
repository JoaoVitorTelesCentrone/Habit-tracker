import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { auth } from "../middleware/auth";
const prisma = new PrismaClient();
const router = Router();

router.get("/today", auth, async (req, res) => {
    const questions = await prisma.question.findMany();
    res.json(questions);
});

router.post("/answer", auth, async (req, res) => {
    const userId = (req as any).user.userId;
    const { questionId, answer } = req.body;
    const ans = await prisma.answer.create({
        data: { userId, questionId, answer, date: new Date() },
    });
    res.json(ans);
});

export default router;