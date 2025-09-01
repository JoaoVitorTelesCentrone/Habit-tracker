import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
const prisma = new PrismaClient();
const router = Router();

router.post("/register", async (req, res) => {
    const { username, email, password } = req.body;
    if (!username || !email || !password) return res.status(400).json({ error: "Campos obrigatórios" });
    const hash = await bcrypt.hash(password, 10);
    try {
        const user = await prisma.user.create({ data: { username, email, password: hash } });
        res.json({ user });
    } catch (e) {
        res.status(400).json({ error: "Usuário ou email já existe" });
    }
});

router.post("/login", async (req, res) => {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ error: "Credenciais inválidas" });
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, { expiresIn: "7d" });
    res.json({ token, user });
});

export default router;