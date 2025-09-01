"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const habitsMock = [
  {
    id: 1,
    name: "Beber água",
    description: "Beba pelo menos 2 litros de água por dia.",
  },
  {
    id: 2,
    name: "Meditar",
    description: "Reserve 10 minutos para meditar e relaxar.",
  },
  {
    id: 3,
    name: "Exercício físico",
    description: "Pratique alguma atividade física diariamente.",
  },
];

export default function HabitTrackerTable() {
  const [completed, setCompleted] = useState<number[]>([]);

  const toggleHabit = (id: number) => {
    let updated;
    if (completed.includes(id)) {
      updated = completed.filter((c) => c !== id);
    } else {
      updated = [...completed, id];
      toast.success("boa");
    }
    setCompleted(updated);
  };

  return (
    <div className="max-w-md mx-auto space-y-4">
      <h2 className="text-xl font-bold">Meus hábitos</h2>
      {habitsMock.map((habit) => (
        <motion.div
          key={habit.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          whileTap={{ scale: 0.95 }}
          className="p-4 rounded-xl border bg-card shadow-sm space-y-2"
        >
          <div className="flex items-center justify-between">
            <span
              className={`text-base ${
                completed.includes(habit.id)
                  ? "line-through text-muted-foreground"
                  : ""
              }`}
            >
              {habit.name}
            </span>
            <Button
              variant={completed.includes(habit.id) ? "outline" : "outline"}
              onClick={() => toggleHabit(habit.id)}
            >
              {completed.includes(habit.id) ? "✅" : "x"}
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">{habit.description}</p>
        </motion.div>
      ))}
    </div>
  );
}
