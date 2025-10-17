export interface Subject {
  name: string;
  pdfLink: string;
  reference: string;
}

export interface Year {
  year: string;
  subjects: Subject[];
}

export interface Course {
  courseName: string;
  languages: string[];
  years: Year[];
}

export interface Quiz {
  course: string;
  subject: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  points: number;
}

export interface LeaderboardEntry {
  userId: string;
  course: string;
  totalPoints: number;
  rank: number;
}
