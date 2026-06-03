// Shared Types
export type ToneType = 'Formal' | 'Legal' | 'Academic' | 'Casual';

export interface ScanResult {
  id: string;
  originalText: string;
  professionalText: string;
  detectedLanguage: string;
  timestamp: number;
}

export interface StudyCard {
  front: string;
  back: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}