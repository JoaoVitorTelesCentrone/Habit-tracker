import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { auth } from "../middleware/auth";
const prisma = new PrismaClient();
const router = Router();

router.get("/", auth, async (req, res) => {
    const userId = (req as any).user.userId;
    const badges = await prisma.badge.findMany({ where: { userId } });
    res.json(badges);
});

export default router;