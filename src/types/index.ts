export interface PointRecord {
  id: string;
  category: string;
  content: string;
  points: number;
  totalPoints: number;
  date: string;
  createdAt: string;
}

export interface Book {
  id: string;
  category: string;
  title: string;
  purchaseChannel: string;
  purchaseDate: string;
  cover?: string;
}

export interface StudyPlan {
  id: string;
  subject: string;
  milestone: string;
  content: string;
  method: string;
  createdAt: string;
}

export interface DailyPlanItem {
  id: string;
  planId: string;
  taskName: string;
  taskContent: string;
  resourceLink?: string;
  completed: boolean;
  date: string;
}

export interface Mistake {
  id: string;
  subject: string;
  knowledgePoint: string;
  question: string;
  answer: string;
  analysis: string;
  date: string;
}

export interface AIAdvice {
  id: string;
  type: 'points' | 'books' | 'plans' | 'mistakes';
  content: string;
  action?: string;
  priority: 'high' | 'medium' | 'low';
  createdAt: string;
}

export interface BookRecommendation {
  id: string;
  title: string;
  author: string;
  reason: string;
  category: string;
  recommendedAge: string;
}

export interface SubjectPlan {
  id: string;
  subject: string;
  items: PlanItem[];
}

export interface PlanItem {
  id: string;
  taskName: string;
  taskContent: string;
  resourceLink?: string;
}
