import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { auth } from "../middleware/auth";
const prisma = new PrismaClient();
const router = Router();

router.get("/", auth, async (req, res) => {
    const userId = (req as any).user.userId;
    const habits = await prisma.habit.findMany({ where: { userId } });
    res.json(habits);
});

router.post("/", auth, async (req, res) => {
    const userId = (req as any).user.userId;
    const { name, description, category } = req.body;
    const habit = await prisma.habit.create({ data: { userId, name, description, category } });
    res.json(habit);
});

router.put("/:id", auth, async (req, res) => {
    const { id } = req.params;
    const { name, description, category } = req.body;
    const habit = await prisma.habit.update({ where: { id: Number(id) }, data: { name, description, category } });
    res.json(habit);
});

router.delete("/:id", auth, async (req, res) => {
    const { id } = req.params;
    await prisma.habit.delete({ where: { id: Number(id) } });
    res.json({ ok: true });
});

router.post("/completion", auth, async (req, res) => {
    const { habitId, date, done } = req.body;
    const completion = await prisma.habitCompletion.create({
        data: { habitId, date: new Date(date), done },
    });
    res.json(completion);
});

export default router;