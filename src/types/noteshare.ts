export type Subject =
  | 'Matematika'
  | 'Informatika'
  | 'Tarix'
  | 'Ingliz tili'
  | 'Fizika';

export type Grade = 7 | 8 | 9 | 10 | 11;

export type NoteType = 'Konspekt' | 'Test to‘plami' | 'Formula/Qisqartma';

export type SortOption = 'newest' | 'downloads' | 'likes';

export type ActiveTab = 'library' | 'qa' | 'leaderboard' | 'saved';

export interface StudyNote {
  id: string;
  title: string;
  subject: Subject;
  grade: Grade;
  type: NoteType;
  author: string;
  createdAt: string;
  summary: string;
  content: string;
  downloads: number;
  likes: number;
  readMinutes: number;
}

export interface PeerAnswer {
  id: string;
  author: string;
  authorGrade: Grade;
  content: string;
  createdAt: string;
  upvotes: number;
}

export interface PeerQuestion {
  id: string;
  title: string;
  subject: Subject;
  grade: Grade;
  details: string;
  author: string;
  createdAt: string;
  upvotes: number;
  answers: PeerAnswer[];
}

export interface StudentContributor {
  id: string;
  name: string;
  grade: Grade;
  sharedNotes: number;
  helpfulAnswers: number;
  points: number;
}

export interface BadgeInfo {
  label: string;
  tier: 'gold' | 'blue' | 'amber' | 'slate';
  minPoints: number;
  nextThreshold: number | null;
}

export interface NoteShareState {
  notes: StudyNote[];
  questions: PeerQuestion[];
  contributors: StudentContributor[];
  likedNoteIds: string[];
  savedNoteIds: string[];
  upvotedQuestionIds: string[];
  upvotedAnswerIds: string[];
  currentUserName: string;
}

export interface NoteFilterCriteria {
  query: string;
  subject: Subject | 'Barchasi';
  grade: Grade | 'Barchasi';
  type: NoteType | 'Barchasi';
  sortBy: SortOption;
  onlySaved?: boolean;
  savedIds?: string[];
}

export interface UploadNoteInput {
  title: string;
  subject: Subject;
  grade: Grade;
  type: NoteType;
  author: string;
  summary: string;
  content: string;
}

export interface AskQuestionInput {
  title: string;
  subject: Subject;
  grade: Grade;
  details: string;
  author: string;
}
