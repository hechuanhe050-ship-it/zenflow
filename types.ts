export enum SessionType {
  MORNING_LESSON = 'MORNING_LESSON',
  EVENING_LESSON = 'EVENING_LESSON',
  MEDITATION = 'MEDITATION',
  CHANTING = 'CHANTING'
}

export interface DailyLog {
  date: string; // ISO Date string YYYY-MM-DD
  completedSessions: SessionType[];
  notes?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  isError?: boolean;
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  TIMER = 'TIMER',
  CHAT = 'CHAT',
  ANALYZE = 'ANALYZE',
  HISTORY = 'HISTORY'
}

export interface ImageAnalysisResult {
  text: string;
}