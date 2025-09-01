"use client";
import React, { useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import confetti from "canvas-confetti";

// Função utilitária para agrupar hábitos por dia da semana
function groupHabitsByDay(
  habits: { id: number; name: string; done: boolean; date: string }[]
) {
  const weekDays = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
  const grouped: Record<string, { done: number; total: number }> = {};

  weekDays.forEach((d) => (grouped[d] = { done: 0, total: 0 }));

  habits.forEach((habit) => {
    const dateObj = new Date(habit.date);
    // JS: 0=Dom, 1=Seg, ..., 6=Sáb
    const dayIdx = dateObj.getDay() === 0 ? 6 : dateObj.getDay() - 1;
    const dayName = weekDays[dayIdx];
    grouped[dayName].total += 1;
    if (habit.done) grouped[dayName].done += 1;
  });

  return weekDays.map((d) => ({
    day: d,
    done: grouped[d].done,
    total: grouped[d].total,
    percent: grouped[d].total
      ? Math.round((grouped[d].done / grouped[d].total) * 100)
      : 0,
  }));
}

// Tooltip customizado
function TooltipCustom({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    const { done, total } = payload[0].payload;
    return (
      <div className="bg-white dark:bg-muted rounded shadow px-3 py-2 text-sm">
        <div className="font-bold">{label}</div>
        <div>Concluídos: {done}</div>
        <div>Pendentes: {total - done}</div>
        <div>Progresso: {total ? Math.round((done / total) * 100) : 0}%</div>
      </div>
    );
  }
  return null;
}

// Chart container
export default function HabitProgressChart({
  habits,
}: {
  habits: { id: number; name: string; done: boolean; date: string }[];
}) {
  const data = groupHabitsByDay(habits);

  // Confetti para dias 100% completos
  useEffect(() => {
    data.forEach((d) => {
      if (d.percent === 100 && d.total > 0) {
        confetti({ particleCount: 60, spread: 70, origin: { y: 0.7 } });
      }
    });
  }, [data]);

  return (
    <div className="w-full max-w-xl mx-auto bg-white dark:bg-muted rounded-xl shadow p-6">
      <h3 className="text-lg font-bold mb-4 text-center">
        Progresso dos Hábitos na Semana
      </h3>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data}>
          <XAxis dataKey="day" tick={{ fontSize: 14 }} />
          <YAxis allowDecimals={false} />
          <Tooltip content={<TooltipCustom />} />
          <Bar dataKey="done" maxBarSize={40}>
            {data.map((entry, idx) => (
              <Cell
                key={entry.day}
                fill={
                  entry.percent === 100
                    ? "#22c55e" // verde
                    : entry.percent >= 50
                    ? "#3b82f6" // azul
                    : "#d1d5db" // cinza
                }
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-2 text-xs text-muted-foreground text-center">
        Cada barra representa o total de hábitos concluídos por dia.
      </div>
    </div>
  );
}
