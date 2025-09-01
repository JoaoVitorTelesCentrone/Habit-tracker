"use client";

import * as React from "react";
import { Calendar } from "@/components/ui/calendar";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { addDays, format, startOfWeek } from "date-fns";
import { ptBR } from "date-fns/locale";
import { useState } from "react";
import HabitTable from "./habitsTable";
import WeekProgressSlider from "./WeekProgress";
import DailyQuizCard from "./DailyQuizCard";
import HabitProgressChart from "@/components/HabitProgressChart";

// Mock de hábitos para o gráfico
const habitsMock = [
	{ id: 1, name: "Beber água", done: true, date: "2025-09-01" },
	{ id: 2, name: "Meditar", done: false, date: "2025-09-01" },
	{ id: 3, name: "Exercício físico", done: true, date: "2025-09-02" },
	{ id: 4, name: "Beber água", done: true, date: "2025-09-02" },
	{ id: 5, name: "Meditar", done: true, date: "2025-09-03" },
	{ id: 6, name: "Exercício físico", done: false, date: "2025-09-03" },
	{ id: 7, name: "Beber água", done: true, date: "2025-09-04" },
	{ id: 8, name: "Meditar", done: true, date: "2025-09-04" },
	{ id: 9, name: "Exercício físico", done: true, date: "2025-09-05" },
	{ id: 10, name: "Beber água", done: false, date: "2025-09-05" },
	{ id: 11, name: "Meditar", done: true, date: "2025-09-06" },
	{ id: 12, name: "Exercício físico", done: true, date: "2025-09-07" },
];

const Tracker = () => {
	const today = new Date();
	const [momento, setMomento] = useState("");
	const [selected, setSelected] = useState<Date>(today);
	const [offset, setOffset] = useState(0); // controla semanas (+1, -1, etc.)

	const start = startOfWeek(addDays(today, offset * 7), { weekStartsOn: 1 });

	const days = Array.from({ length: 7 }, (_, i) => addDays(start, i));

	React.useEffect(() => {
		const hour = new Date().getHours();

		if (hour >= 5 && hour < 12) {
			setMomento("Bom dia");
		} else if (hour >= 12 && hour < 18) {
			setMomento("Boa tarde");
		} else {
			setMomento("Boa noite");
		}
	}, []);

	// Função para converter getDay() (0=domingo) para 1=segunda, ..., 7=domingo
	const getCurrentDayIndex = (date: Date) => {
		const jsDay = date.getDay(); // 0=domingo, 1=segunda, ..., 6=sábado
		return jsDay === 0 ? 7 : jsDay; // 1=segunda, ..., 7=domingo
	};

	return (
		<div className="flex flex-col items-center gap-4 p-4">
			<h3>{momento} Username</h3>
			<p className="text-muted-foreground">
				Dia selecionado:{" "}
				<strong>
					{format(selected, "EEEE, d 'de' MMMM", { locale: ptBR })}
				</strong>
			</p>
			<div className="flex items-center gap-2">
				<button
					onClick={() => setOffset(offset - 1)}
					className="p-2 rounded-full hover:bg-accent"
				>
					<ChevronLeft className="w-5 h-5" />
				</button>

				<div className="flex gap-4">
					{days.map((day, i) => {
						const isToday =
							format(day, "yyyy-MM-dd") === format(today, "yyyy-MM-dd");
						const isSelected =
							format(day, "yyyy-MM-dd") === format(selected, "yyyy-MM-dd");

						return (
							<div key={format(day, "yyyy-MM-dd")}>
								<span className="text-sm font-medium ml-4">
									{format(day, "EEEEE", { locale: ptBR })} {/* S, T, Q... */}
								</span>
								<button
									onClick={() => setSelected(day)}
									className={`
                    flex flex-col items-center justify-center w-12 h-12 rounded-full border 
                    transition-all duration-200
                    ${
                    	isSelected
                    		? "bg-primary text-primary-foreground"
                    		: "bg-muted hover:bg-accent"
                    }
                    ${isToday && !isSelected ? "ring-2 ring-primary" : ""}
                    `}
								>
									<span className="text-xs">{format(day, "d")}</span>
								</button>
							</div>
						);
					})}
				</div>

				<button
					onClick={() => setOffset(offset + 1)}
					className="p-2 rounded-full hover:bg-accent"
				>
					<ChevronRight className="w-5 h-5" />
				</button>
			</div>
			<HabitTable />
			<HabitProgressChart habits={habitsMock} />
			<DailyQuizCard />
			<WeekProgressSlider
				currentDay={getCurrentDayIndex(selected)}
				totalDays={7}
			/>
		</div>
	);
};

export default Tracker;
