export interface Subject {
  name: string;
  pdfLink: string;
  reference: string;
}

export interface Year {
  year: string;
  subjects: Subject[];
  academicPhase: string;
}

export interface Course {
  courseName: string;
  languages: string[];
  totalDuration: string;
  academicDuration: string;
  internship: string;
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
