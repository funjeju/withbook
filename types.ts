export interface Book {
  title: string;
  author: string;
  coverImageUrl: string;
  keywords: string[];
  oneLineReview: string;
  recommendationReason: string;
  activitySuitability: string;
}

export interface RecommendationParams {
  grade: string;
  region: string;
  categories: string[];
  goal: string;
}

export interface Activity {
  name: string;
  description: string;
  type: 'cover_explorer' | 'kwl_board' | 'keyword_mindmap' | 'research_mission';
  tags: string[];
}

export interface PrintSettings {
  schoolName: string;
  gradeClass: string;
  includeStudentInfo: boolean;
  includeQrCode: boolean;
  margin: 'default' | 'narrow' | 'none';
}

export type EducationModel = 'sequential' | 'thematic' | 'collaborative' | 'project';

export interface DuringReadingSettings {
  totalSessions: number;
  schoolName: string;
  gradeClass: string;
  teacherName: string;
  includeStudentInfo: boolean;
  model: EducationModel;
  margin: 'default' | 'narrow' | 'none';
}

export interface ReadingPlanItem {
  session: string; // e.g., "1-2차시"
  goal: string;
  worksheetTitle: string;
  worksheetType: string; // From AI, e.g., 'SEQUENTIAL_SUMMARY', 'ROLE_SHEET_ANALYST'
  details: any; // Editable content for the worksheet
}