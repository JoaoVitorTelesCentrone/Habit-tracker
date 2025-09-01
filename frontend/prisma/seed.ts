import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
    const user = await prisma.user.create({
        data: {
            username: "joao",
            email: "joao@email.com",
            password: "$2b$10$hash", // hash de senha
        },
    });

    await prisma.habit.createMany({
        data: [
            { userId: user.id, name: "Beber água", description: "2L por dia", category: "saúde" },
            { userId: user.id, name: "Exercício", description: "30min", category: "fitness" },
        ],
    });

    await prisma.question.createMany({
        data: [
            { category: "motivação", question: "Como está sua motivação?", options: ["Alta", "Média", "Baixa"] },
            { category: "sentimento", question: "Como você está se sentindo?", options: ["Feliz", "Triste", "Ansioso"] },
        ],
    });
}

main().finally(() => prisma.$disconnect());