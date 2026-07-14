import { create } from 'zustand';
import type { StudyPlan, DailyPlanItem, SubjectPlan } from '@/types';
import { mockStudyPlans, mockDailyPlan, mockSubjectPlans } from '@/data/mockData';
import { storage } from '@/utils/storage';

interface PlansState {
  studyPlans: StudyPlan[];
  dailyPlan: DailyPlanItem[];
  subjectPlans: SubjectPlan[];
  addStudyPlan: (plan: Omit<StudyPlan, 'id' | 'createdAt'>) => void;
  updateStudyPlan: (id: string, plan: Partial<StudyPlan>) => void;
  deleteStudyPlan: (id: string) => void;
  toggleDailyPlanItem: (id: string) => void;
  addDailyPlanItem: (item: Omit<DailyPlanItem, 'id' | 'completed' | 'date'>) => void;
  addSubjectPlanItem: (subjectPlanId: string, item: { taskName: string; taskContent: string; resourceLink?: string }) => void;
}

export const usePlansStore = create<PlansState>((set) => ({
  studyPlans: storage.get('studyPlans', mockStudyPlans),
  dailyPlan: storage.get('dailyPlan', mockDailyPlan),
  subjectPlans: storage.get('subjectPlans', mockSubjectPlans),
  
  addStudyPlan: (plan) => set((state) => {
    const newPlan: StudyPlan = {
      ...plan,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    const newPlans = [...state.studyPlans, newPlan];
    storage.set('studyPlans', newPlans);
    return { studyPlans: newPlans };
  }),
  
  updateStudyPlan: (id, plan) => set((state) => {
    const newPlans = state.studyPlans.map(p => 
      p.id === id ? { ...p, ...plan } : p
    );
    storage.set('studyPlans', newPlans);
    return { studyPlans: newPlans };
  }),
  
  deleteStudyPlan: (id) => set((state) => {
    const newPlans = state.studyPlans.filter(p => p.id !== id);
    storage.set('studyPlans', newPlans);
    return { studyPlans: newPlans };
  }),
  
  toggleDailyPlanItem: (id) => set((state) => {
    const newDailyPlan = state.dailyPlan.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    storage.set('dailyPlan', newDailyPlan);
    return { dailyPlan: newDailyPlan };
  }),
  
  addDailyPlanItem: (item) => set((state) => {
    const newItem: DailyPlanItem = {
      ...item,
      id: Date.now().toString(),
      completed: false,
      date: new Date().toISOString().split('T')[0],
    };
    const newDailyPlan = [...state.dailyPlan, newItem];
    storage.set('dailyPlan', newDailyPlan);
    return { dailyPlan: newDailyPlan };
  }),
  
  addSubjectPlanItem: (subjectPlanId, item) => set((state) => {
    const newSubjectPlans = state.subjectPlans.map(sp => {
      if (sp.id === subjectPlanId) {
        return {
          ...sp,
          items: [...sp.items, { ...item, id: `${sp.id}-${Date.now()}` }]
        };
      }
      return sp;
    });
    storage.set('subjectPlans', newSubjectPlans);
    return { subjectPlans: newSubjectPlans };
  }),
}));