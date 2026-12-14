import type {
  AskQuestionInput,
  BadgeInfo,
  Grade,
  NoteFilterCriteria,
  NoteShareState,
  PeerAnswer,
  PeerQuestion,
  StudentContributor,
  StudyNote,
  UploadNoteInput,
} from '../types/noteshare';

export const POINTS_FOR_NOTE_UPLOAD = 25;
export const POINTS_FOR_ANSWER = 15;
export const POINTS_FOR_QUESTION = 10;
export const POINTS_FOR_UPVOTE = 5;

export function getBadgeForPoints(points: number): BadgeInfo {
  if (points >= 250) {
    return {
      label: 'Ustoz yordamchi',
      tier: 'gold',
      minPoints: 250,
      nextThreshold: null,
    };
  }
  if (points >= 150) {
    return {
      label: 'Faol bilimdon',
      tier: 'blue',
      minPoints: 150,
      nextThreshold: 250,
    };
  }
  if (points >= 75) {
    return {
      label: 'Ilm izlovchi',
      tier: 'amber',
      minPoints: 75,
      nextThreshold: 150,
    };
  }
  return {
    label: 'Yangi ishtirokchi',
    tier: 'slate',
    minPoints: 0,
    nextThreshold: 75,
  };
}

export function filterNotes(
  notes: StudyNote[],
  criteria: NoteFilterCriteria
): StudyNote[] {
  const normalizedQuery = criteria.query.trim().toLowerCase();

  const filtered = notes.filter((note) => {
    if (criteria.onlySaved) {
      const savedSet = new Set(criteria.savedIds ?? []);
      if (!savedSet.has(note.id)) {
        return false;
      }
    }

    if (criteria.subject !== 'Barchasi' && note.subject !== criteria.subject) {
      return false;
    }

    if (criteria.grade !== 'Barchasi' && note.grade !== criteria.grade) {
      return false;
    }

    if (criteria.type !== 'Barchasi' && note.type !== criteria.type) {
      return false;
    }

    if (normalizedQuery.length > 0) {
      const haystack = `${note.title} ${note.summary} ${note.author} ${note.subject} ${note.type}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });

  const sorted = [...filtered];
  if (criteria.sortBy === 'downloads') {
    sorted.sort((a, b) => b.downloads - a.downloads);
  } else if (criteria.sortBy === 'likes') {
    sorted.sort((a, b) => b.likes - a.likes);
  } else {
    sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  return sorted;
}

export function computeLeaderboard(
  contributors: StudentContributor[]
): Array<StudentContributor & { rank: number; badge: BadgeInfo }> {
  const sorted = [...contributors].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.sharedNotes !== a.sharedNotes) return b.sharedNotes - a.sharedNotes;
    if (b.helpfulAnswers !== a.helpfulAnswers) {
      return b.helpfulAnswers - a.helpfulAnswers;
    }
    return a.name.localeCompare(b.name);
  });

  return sorted.map((student, index) => ({
    ...student,
    rank: index + 1,
    badge: getBadgeForPoints(student.points),
  }));
}

export interface NoteValidationErrors {
  title?: string;
  author?: string;
  summary?: string;
  content?: string;
}

export function validateNoteInput(input: UploadNoteInput): NoteValidationErrors {
  const errors: NoteValidationErrors = {};
  if (input.title.trim().length < 5) {
    errors.title = 'Sarlavha kamida 5 ta belgidan iborat bo‘lishi kerak.';
  }
  if (input.author.trim().length < 3) {
    errors.author = 'Muallif ismini kiriting (kamida 3 ta belgi).';
  }
  if (input.summary.trim().length < 10) {
    errors.summary = 'Qisqacha mazmun kamida 10 ta belgidan iborat bo‘lishi kerak.';
  }
  if (input.content.trim().length < 20) {
    errors.content = 'Asosiy konspekt matni kamida 20 ta belgi bo‘lishi kerak.';
  }
  return errors;
}

export interface QuestionValidationErrors {
  title?: string;
  details?: string;
  author?: string;
}

export function validateQuestionInput(
  input: AskQuestionInput
): QuestionValidationErrors {
  const errors: QuestionValidationErrors = {};
  if (input.title.trim().length < 8) {
    errors.title = 'Savol sarlavhasi kamida 8 ta belgi bo‘lishi kerak.';
  }
  if (input.details.trim().length < 12) {
    errors.details = 'Savol tafsilotini kamida 12 ta belgi bilan tushuntiring.';
  }
  if (input.author.trim().length < 3) {
    errors.author = 'Ismingizni kiriting.';
  }
  return errors;
}

export function validateAnswerInput(text: string): string | null {
  if (text.trim().length < 8) {
    return 'Javob kamida 8 ta belgidan iborat bo‘lishi kerak.';
  }
  return null;
}

function upsertContributor(
  contributors: StudentContributor[],
  name: string,
  grade: Grade,
  delta: { points: number; sharedNotes?: number; helpfulAnswers?: number }
): StudentContributor[] {
  const trimmedName = name.trim();
  const existingIndex = contributors.findIndex(
    (c) => c.name.toLowerCase() === trimmedName.toLowerCase()
  );

  if (existingIndex === -1) {
    const created: StudentContributor = {
      id: `stu-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: trimmedName,
      grade,
      sharedNotes: delta.sharedNotes ?? 0,
      helpfulAnswers: delta.helpfulAnswers ?? 0,
      points: Math.max(0, delta.points),
    };
    return [...contributors, created];
  }

  return contributors.map((c, idx) =>
    idx === existingIndex
      ? {
          ...c,
          sharedNotes: Math.max(0, c.sharedNotes + (delta.sharedNotes ?? 0)),
          helpfulAnswers: Math.max(
            0,
            c.helpfulAnswers + (delta.helpfulAnswers ?? 0)
          ),
          points: Math.max(0, c.points + delta.points),
        }
      : c
  );
}

export function applyNoteUpload(
  state: NoteShareState,
  input: UploadNoteInput,
  todayIso = new Date().toISOString().slice(0, 10)
): { nextState: NoteShareState; createdNote: StudyNote } {
  const words = input.content.trim().split(/\s+/).length;
  const readMinutes = Math.max(2, Math.ceil(words / 120));

  const createdNote: StudyNote = {
    id: `note-${Date.now()}`,
    title: input.title.trim(),
    subject: input.subject,
    grade: input.grade,
    type: input.type,
    author: input.author.trim(),
    createdAt: todayIso,
    summary: input.summary.trim(),
    content: input.content.trim(),
    downloads: 0,
    likes: 0,
    readMinutes,
  };

  const nextContributors = upsertContributor(
    state.contributors,
    input.author,
    input.grade,
    { points: POINTS_FOR_NOTE_UPLOAD, sharedNotes: 1 }
  );

  return {
    createdNote,
    nextState: {
      ...state,
      notes: [createdNote, ...state.notes],
      contributors: nextContributors,
      currentUserName: input.author.trim(),
    },
  };
}

export function applyQuestionSubmit(
  state: NoteShareState,
  input: AskQuestionInput
): { nextState: NoteShareState; createdQuestion: PeerQuestion } {
  const createdQuestion: PeerQuestion = {
    id: `q-${Date.now()}`,
    title: input.title.trim(),
    subject: input.subject,
    grade: input.grade,
    details: input.details.trim(),
    author: input.author.trim(),
    createdAt: 'Hozirgina',
    upvotes: 0,
    answers: [],
  };

  const nextContributors = upsertContributor(
    state.contributors,
    input.author,
    input.grade,
    { points: POINTS_FOR_QUESTION }
  );

  return {
    createdQuestion,
    nextState: {
      ...state,
      questions: [createdQuestion, ...state.questions],
      contributors: nextContributors,
      currentUserName: input.author.trim(),
    },
  };
}

export function applyAnswerSubmit(
  state: NoteShareState,
  questionId: string,
  author: string,
  authorGrade: Grade,
  content: string
): NoteShareState {
  const newAnswer: PeerAnswer = {
    id: `ans-${Date.now()}`,
    author: author.trim(),
    authorGrade,
    content: content.trim(),
    createdAt: 'Hozirgina',
    upvotes: 0,
  };

  const nextQuestions = state.questions.map((q) =>
    q.id === questionId ? { ...q, answers: [...q.answers, newAnswer] } : q
  );

  const nextContributors = upsertContributor(
    state.contributors,
    author,
    authorGrade,
    { points: POINTS_FOR_ANSWER, helpfulAnswers: 1 }
  );

  return {
    ...state,
    questions: nextQuestions,
    contributors: nextContributors,
    currentUserName: author.trim(),
  };
}

export function toggleAnswerUpvote(
  state: NoteShareState,
  questionId: string,
  answerId: string
): NoteShareState {
  const alreadyUpvoted = state.upvotedAnswerIds.includes(answerId);
  const delta = alreadyUpvoted ? -1 : 1;

  let answerAuthor: string | null = null;
  let answerGrade: Grade = 10;

  const nextQuestions = state.questions.map((q) => {
    if (q.id !== questionId) return q;
    return {
      ...q,
      answers: q.answers.map((ans) => {
        if (ans.id !== answerId) return ans;
        answerAuthor = ans.author;
        answerGrade = ans.authorGrade;
        return { ...ans, upvotes: Math.max(0, ans.upvotes + delta) };
      }),
    };
  });

  const nextUpvotedIds = alreadyUpvoted
    ? state.upvotedAnswerIds.filter((id) => id !== answerId)
    : [...state.upvotedAnswerIds, answerId];

  const nextContributors = answerAuthor
    ? upsertContributor(state.contributors, answerAuthor, answerGrade, {
        points: delta * POINTS_FOR_UPVOTE,
      })
    : state.contributors;

  return {
    ...state,
    questions: nextQuestions,
    upvotedAnswerIds: nextUpvotedIds,
    contributors: nextContributors,
  };
}

export function toggleQuestionUpvote(
  state: NoteShareState,
  questionId: string
): NoteShareState {
  const alreadyUpvoted = state.upvotedQuestionIds.includes(questionId);
  const delta = alreadyUpvoted ? -1 : 1;

  const nextQuestions = state.questions.map((q) =>
    q.id === questionId
      ? { ...q, upvotes: Math.max(0, q.upvotes + delta) }
      : q
  );

  const nextUpvotedIds = alreadyUpvoted
    ? state.upvotedQuestionIds.filter((id) => id !== questionId)
    : [...state.upvotedQuestionIds, questionId];

  return {
    ...state,
    questions: nextQuestions,
    upvotedQuestionIds: nextUpvotedIds,
  };
}

export function toggleNoteLike(
  state: NoteShareState,
  noteId: string
): NoteShareState {
  const alreadyLiked = state.likedNoteIds.includes(noteId);
  const delta = alreadyLiked ? -1 : 1;

  let targetAuthor: string | null = null;
  let targetGrade: Grade = 10;

  const nextNotes = state.notes.map((n) => {
    if (n.id !== noteId) return n;
    targetAuthor = n.author;
    targetGrade = n.grade;
    return { ...n, likes: Math.max(0, n.likes + delta) };
  });

  const nextLikedIds = alreadyLiked
    ? state.likedNoteIds.filter((id) => id !== noteId)
    : [...state.likedNoteIds, noteId];

  const nextContributors = targetAuthor
    ? upsertContributor(state.contributors, targetAuthor, targetGrade, {
        points: delta * POINTS_FOR_UPVOTE,
      })
    : state.contributors;

  return {
    ...state,
    notes: nextNotes,
    likedNoteIds: nextLikedIds,
    contributors: nextContributors,
  };
}

export function toggleNoteSaved(
  state: NoteShareState,
  noteId: string
): NoteShareState {
  const isSaved = state.savedNoteIds.includes(noteId);
  return {
    ...state,
    savedNoteIds: isSaved
      ? state.savedNoteIds.filter((id) => id !== noteId)
      : [...state.savedNoteIds, noteId],
  };
}

export function incrementNoteDownload(
  state: NoteShareState,
  noteId: string
): NoteShareState {
  return {
    ...state,
    notes: state.notes.map((n) =>
      n.id === noteId ? { ...n, downloads: n.downloads + 1 } : n
    ),
  };
}

export type MarkdownBlock =
  | { kind: 'h1'; text: string }
  | { kind: 'h2'; text: string }
  | { kind: 'h3'; text: string }
  | { kind: 'quote'; text: string }
  | { kind: 'formula'; lines: string[] }
  | { kind: 'code'; language: string; lines: string[] }
  | { kind: 'ul'; items: string[] }
  | { kind: 'ol'; items: string[] }
  | { kind: 'p'; text: string };

export function parseMarkdownBlocks(markdown: string): MarkdownBlock[] {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: MarkdownBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim();
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1;
      if (lang === 'formula') {
        blocks.push({ kind: 'formula', lines: codeLines });
      } else {
        blocks.push({ kind: 'code', language: lang || 'text', lines: codeLines });
      }
      continue;
    }

    if (trimmed.startsWith('### ')) {
      blocks.push({ kind: 'h3', text: trimmed.slice(4) });
      i += 1;
      continue;
    }

    if (trimmed.startsWith('## ')) {
      blocks.push({ kind: 'h2', text: trimmed.slice(3) });
      i += 1;
      continue;
    }

    if (trimmed.startsWith('# ')) {
      blocks.push({ kind: 'h1', text: trimmed.slice(2) });
      i += 1;
      continue;
    }

    if (trimmed.startsWith('> ')) {
      blocks.push({ kind: 'quote', text: trimmed.slice(2) });
      i += 1;
      continue;
    }

    if (trimmed.startsWith('- ')) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('- ')) {
        items.push(lines[i].trim().slice(2));
        i += 1;
      }
      blocks.push({ kind: 'ul', items });
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i += 1;
      }
      blocks.push({ kind: 'ol', items });
      continue;
    }

    const paragraphLines: string[] = [trimmed];
    i += 1;
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('- ') &&
      !lines[i].trim().startsWith('> ') &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      paragraphLines.push(lines[i].trim());
      i += 1;
    }
    blocks.push({ kind: 'p', text: paragraphLines.join(' ') });
  }

  return blocks;
}
