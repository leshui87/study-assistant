import { create } from 'zustand';
import type { Mistake } from '@/types';
import { mockMistakes } from '@/data/mockData';
import { storage } from '@/utils/storage';

interface MistakesState {
  mistakes: Mistake[];
  addMistake: (mistake: Omit<Mistake, 'id'>) => void;
  updateMistake: (id: string, mistake: Partial<Mistake>) => void;
  deleteMistake: (id: string) => void;
}

export const useMistakesStore = create<MistakesState>((set) => ({
  mistakes: storage.get('mistakes', mockMistakes),
  addMistake: (mistake) => set((state) => {
    const newMistake: Mistake = {
      ...mistake,
      id: Date.now().toString(),
    };
    const newMistakes = [...state.mistakes, newMistake];
    storage.set('mistakes', newMistakes);
    return { mistakes: newMistakes };
  }),
  updateMistake: (id, mistake) => set((state) => {
    const newMistakes = state.mistakes.map(m => 
      m.id === id ? { ...m, ...mistake } : m
    );
    storage.set('mistakes', newMistakes);
    return { mistakes: newMistakes };
  }),
  deleteMistake: (id) => set((state) => {
    const newMistakes = state.mistakes.filter(m => m.id !== id);
    storage.set('mistakes', newMistakes);
    return { mistakes: newMistakes };
  }),
}));