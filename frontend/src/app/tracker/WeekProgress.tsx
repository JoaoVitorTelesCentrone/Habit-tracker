import { motion } from "framer-motion";
import React from "react";

type WeekProgressSliderProps = {
  currentDay: number; // 1 a totalDays
  totalDays?: number; // padrão 7
};

export const WeekProgressSlider: React.FC<WeekProgressSliderProps> = ({
  currentDay,
  totalDays = 7,
}) => {
  const progress =
    (Math.max(0, Math.min(currentDay, totalDays)) / totalDays) * 100;

  return (
    <div className="w-full max-w-lg mx-auto flex flex-col items-center gap-2">
      {/* Porcentagem de progresso */}
      <div className="my-2 text-sm font-semibold text-primary">
        {progress.toFixed(0)}% da semana concluido
      </div>
      {/* Barra de progresso */}
      <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden relative">
        <motion.div
          className="h-4 bg-primary rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
      </div>
    </div>
  );
};

export default WeekProgressSlider;
