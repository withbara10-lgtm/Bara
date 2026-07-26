export interface ReadingLog {
  id: string;
  grade: number; // 학년 (1~6)
  classNum: number; // 반 (1~15)
  studentName: string; // 이름
  bookTitle: string; // 도서명
  author: string; // 지은이
  publisher: string; // 출판사
  readDate: string; // 독서 일자 (YYYY-MM-DD)
  plotSummary: string; // 줄거리
  impression: string; // 간단한 소감 및 느낀점
  category: string; // 장르/분류 (문학, 과학/IT, 인문/사회, 예술/체육, 기타)
  rating: number; // 별점 (1~5)
  createdAt: string; // 작성시각 ISO String
  status: 'approved' | 'pending'; // 승인 상태
}

export interface GoogleSheetConfig {
  webAppUrl: string;
  isEnabled: boolean;
  lastSyncedAt?: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  date: string;
  isImportant?: boolean;
}

export interface MonthlyGoal {
  targetCount: number;
  month: string; // e.g. "2026-07"
}
