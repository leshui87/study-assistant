import { create } from 'zustand';
import type { PointRecord } from '@/types';
import { mockPoints } from '@/data/mockData';
import { storage } from '@/utils/storage';

interface PointsState {
  points: PointRecord[];
  addPoint: (point: Omit<PointRecord, 'id' | 'createdAt' | 'totalPoints'>) => void;
  updatePoint: (id: string, point: Partial<PointRecord>) => void;
  deletePoint: (id: string) => void;
}

export const usePointsStore = create<PointsState>((set) => ({
  points: storage.get('points', mockPoints),
  addPoint: (point) => set((state) => {
    const totalPoints = state.points.reduce((sum, p) => sum + p.points, 0) + point.points;
    const newPoint: PointRecord = {
      ...point,
      id: Date.now().toString(),
      totalPoints,
      createdAt: new Date().toISOString(),
    };
    const newPoints = [...state.points, newPoint];
    storage.set('points', newPoints);
    return { points: newPoints };
  }),
  updatePoint: (id, point) => set((state) => {
    const newPoints = state.points.map(p => 
      p.id === id ? { ...p, ...point } : p
    );
    storage.set('points', newPoints);
    return { points: newPoints };
  }),
  deletePoint: (id) => set((state) => {
    const newPoints = state.points.filter(p => p.id !== id);
    storage.set('points', newPoints);
    return { points: newPoints };
  }),
}));