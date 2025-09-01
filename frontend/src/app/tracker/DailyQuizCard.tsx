"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

// Mock das perguntas
const questions = [
	{
		category: "motivação",
		text: "Como está sua motivação hoje?",
		options: ["Alta", "Média", "Baixa", "Preciso de um impulso"],
	},
	{
		category: "sentimento",
		text: "Como você está se sentindo agora?",
		options: ["Feliz", "Ansioso", "Cansado", "Animado"],
	},
	{
		category: "exercício físico",
		text: "Você fez algum exercício físico hoje?",
		options: ["Sim, bastante", "Pouco", "Ainda não", "Não pretendo"],
	},
	{
		category: "água",
		text: "Quantos copos de água você já tomou hoje?",
		options: ["0-2", "3-5", "6-8", "Mais de 8"],
	},
];

// Card principal
export default function DailyQuizCard() {
	const [started, setStarted] = useState(false);
	const [current, setCurrent] = useState(0);
	const [answers, setAnswers] = useState<string[]>([]);
	const [finished, setFinished] = useState(false);

	const handleSelect = (option: string) => {
		setAnswers((prev) => {
			const copy = [...prev];
			copy[current] = option;
			return copy;
		});
	};

	const handleNext = () => {
		if (current < questions.length - 1) {
			setCurrent(current + 1);
		} else {
			setFinished(true);
		}
	};

	// Fechar quiz
	const handleClose = () => {
		setStarted(false);
		setCurrent(0);
		setAnswers([]);
		setFinished(false);
	};

	return (
		<div className="flex flex-col items-center justify-center min-h-[300px]">
			<AnimatePresence>
				{!started && !finished && (
					<motion.div
						key="card"
						initial={{ scale: 0.8, opacity: 0 }}
						animate={{ scale: 1, opacity: 1 }}
						exit={{ scale: 0.8, opacity: 0 }}
						transition={{ type: "spring", stiffness: 200, damping: 20 }}
						className="w-72 h-72 bg-primary text-primary-foreground rounded-xl shadow-lg flex items-center justify-center cursor-pointer select-none text-xl font-bold"
						onClick={() => setStarted(true)}
					>
						Questionário do Dia
					</motion.div>
				)}

				{started && !finished && (
					<motion.div
						key="question"
						initial={{ x: 100, opacity: 0 }}
						animate={{ x: 0, opacity: 1 }}
						exit={{ x: -100, opacity: 0 }}
						transition={{ type: "spring", stiffness: 200, damping: 20 }}
						className="w-80 bg-white dark:bg-muted rounded-xl shadow-lg p-6 flex flex-col gap-6"
					>
						<Question
							question={questions[current]}
							selected={answers[current]}
							onSelect={handleSelect}
						/>
						<div className="flex justify-end">
							<button
								className={`px-6 py-2 rounded-full bg-primary text-primary-foreground font-semibold shadow hover:scale-105 transition-all disabled:opacity-50`}
								disabled={!answers[current]}
								onClick={handleNext}
							>
								{current < questions.length - 1 ? "Próxima" : "Finalizar"}
							</button>
						</div>
					</motion.div>
				)}

				{finished && (
					<div
						key="result"
						className="w-80 bg-primary text-primary-foreground rounded-xl shadow-lg p-8 flex flex-col items-center gap-4"
					>
						<Sparkles className="w-16 h-16 text-yellow-400 drop-shadow-lg mb-2" />
						<div className="text-lg font-bold mb-2">
							Parabéns! Você concluiu o questionário 🎉
						</div>
						<div className="w-full text-left text-sm bg-white/60 dark:bg-muted/60 rounded p-2">
							<strong>Suas respostas:</strong>
							<ul className="mt-2 list-disc ml-4">
								{questions.map((q, i) => (
									<li key={q.category}>
										<span className="font-semibold">{q.text}</span>
										<span className="ml-2">{answers[i]}</span>
									</li>
								))}
							</ul>
						</div>
						<button
							className="mt-4 px-6 py-2 rounded-full bg-white text-primary font-semibold shadow hover:scale-105 transition-all"
							onClick={handleClose}
						>
							Fechar
						</button>
					</div>
				)}
			</AnimatePresence>
		</div>
	);
}

// Componente de pergunta
function Question({
	question,
	selected,
	onSelect,
}: {
	question: { category: string; text: string; options: string[] };
	selected?: string;
	onSelect: (option: string) => void;
}) {
	return (
		<div>
			<div className="text-lg font-semibold mb-4">{question.text}</div>
			<Options
				options={question.options}
				selected={selected}
				onSelect={onSelect}
			/>
		</div>
	);
}

// Componente de opções
function Options({
	options,
	selected,
	onSelect,
}: {
	options: string[];
	selected?: string;
	onSelect: (option: string) => void;
}) {
	return (
		<div className="flex flex-col gap-3">
			{options.map((opt) => (
				<motion.button
					key={opt}
					whileTap={{ scale: 0.97 }}
					whileHover={{ scale: 1.04 }}
					className={`w-full px-4 py-2 rounded-lg border font-medium transition-all
            ${
							selected === opt
								? "bg-primary text-primary-foreground border-primary"
								: "bg-muted text-muted-foreground border-muted"
						}`}
					onClick={() => onSelect(opt)}
				>
					{opt}
				</motion.button>
			))}
		</div>
	);
}
