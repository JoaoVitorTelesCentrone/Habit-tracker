import { atom } from "jotai";

export type Habit = {
    id: number;
    name: string;
    description: string;
};

export const habitsAtom = atom<Habit[]>([]);