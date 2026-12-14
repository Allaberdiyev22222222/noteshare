import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { LeaderboardView } from './components/LeaderboardView';
import { NoteReaderModal } from './components/NoteReaderModal';
import { NotesLibrary } from './components/NotesLibrary';
import { PeerQAView } from './components/PeerQAView';
import { TopBar } from './components/TopBar';
import { UploadNoteModal } from './components/UploadNoteModal';
import { createInitialState } from './data/seedData';
import type {
  ActiveTab,
  AskQuestionInput,
  Grade,
  NoteShareState,
  NoteType,
  SortOption,
  StudyNote,
  Subject,
  UploadNoteInput,
} from './types/noteshare';
import {
  POINTS_FOR_NOTE_UPLOAD,
  applyAnswerSubmit,
  applyNoteUpload,
  applyQuestionSubmit,
  filterNotes,
  incrementNoteDownload,
  toggleAnswerUpvote,
  toggleNoteLike,
  toggleNoteSaved,
  toggleQuestionUpvote,
} from './utils/noteshareLogic';

const STORAGE_KEY = 'noteshare_uz_state_v1';

function loadPersistedState(): NoteShareState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<NoteShareState>;
    const fallback = createInitialState();
    return {
      notes: Array.isArray(parsed.notes) ? parsed.notes : fallback.notes,
      questions: Array.isArray(parsed.questions)
        ? parsed.questions
        : fallback.questions,
      contributors: Array.isArray(parsed.contributors)
        ? parsed.contributors
        : fallback.contributors,
      likedNoteIds: Array.isArray(parsed.likedNoteIds)
        ? parsed.likedNoteIds
        : [],
      savedNoteIds: Array.isArray(parsed.savedNoteIds)
        ? parsed.savedNoteIds
        : fallback.savedNoteIds,
      upvotedQuestionIds: Array.isArray(parsed.upvotedQuestionIds)
        ? parsed.upvotedQuestionIds
        : [],
      upvotedAnswerIds: Array.isArray(parsed.upvotedAnswerIds)
        ? parsed.upvotedAnswerIds
        : [],
      currentUserName:
        typeof parsed.currentUserName === 'string' &&
        parsed.currentUserName.trim().length > 0
          ? parsed.currentUserName
          : fallback.currentUserName,
    };
  } catch {
    return createInitialState();
  }
}

export default function App() {
  const [state, setState] = useState<NoteShareState>(() => loadPersistedState());
  const [activeTab, setActiveTab] = useState<ActiveTab>('library');
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState<Subject | 'Barchasi'>('Barchasi');
  const [grade, setGrade] = useState<Grade | 'Barchasi'>('Barchasi');
  const [type, setType] = useState<NoteType | 'Barchasi'>('Barchasi');
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues in restricted browsers
    }
  }, [state]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 5000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const filteredNotes = useMemo(
    () =>
      filterNotes(state.notes, {
        query,
        subject,
        grade,
        type,
        sortBy,
        onlySaved: activeTab === 'saved',
        savedIds: state.savedNoteIds,
      }),
    [state.notes, state.savedNoteIds, query, subject, grade, type, sortBy, activeTab]
  );

  const selectedNote: StudyNote | null = useMemo(
    () => state.notes.find((n) => n.id === selectedNoteId) ?? null,
    [state.notes, selectedNoteId]
  );

  const totalDownloads = useMemo(
    () => state.notes.reduce((sum, n) => sum + n.downloads, 0),
    [state.notes]
  );

  const currentUserPoints = useMemo(() => {
    const found = state.contributors.find(
      (c) => c.name.toLowerCase() === state.currentUserName.toLowerCase()
    );
    return found?.points ?? 0;
  }, [state.contributors, state.currentUserName]);

  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo(0, 0);
  };

  const handleResetFilters = () => {
    setQuery('');
    setSubject('Barchasi');
    setGrade('Barchasi');
    setType('Barchasi');
    setSortBy('newest');
  };

  const handleUploadSubmit = (input: UploadNoteInput) => {
    setState((prev) => applyNoteUpload(prev, input).nextState);
    setIsUploadOpen(false);
    handleResetFilters();
    handleSelectTab('library');
    setToastMessage(
      `«${input.title.trim()}» kutubxonaga qo‘shildi! +${POINTS_FOR_NOTE_UPLOAD} reyting bali berildi.`
    );
  };

  const handleQuestionSubmit = (input: AskQuestionInput) => {
    setState((prev) => applyQuestionSubmit(prev, input).nextState);
    setToastMessage('Savolingiz hamjamiyatga joylandi! +10 reyting bali.');
  };

  const handleAnswerSubmit = (
    questionId: string,
    author: string,
    authorGrade: Grade,
    content: string
  ) => {
    setState((prev) =>
      applyAnswerSubmit(prev, questionId, author, authorGrade, content)
    );
    setToastMessage('Javobingiz qo‘shildi! +15 reyting bali berildi.');
  };

  const mobileTabs: Array<{ id: ActiveTab; label: string }> = [
    { id: 'library', label: 'Kutubxona' },
    { id: 'qa', label: 'Savollar' },
    { id: 'leaderboard', label: 'Reyting' },
    {
      id: 'saved',
      label:
        state.savedNoteIds.length > 0
          ? `Saqlangan (${state.savedNoteIds.length})`
          : 'Saqlangan',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenUpload={() => setIsUploadOpen(true)}
        savedCount={state.savedNoteIds.length}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        <div
          className="md:hidden grid grid-cols-4 gap-1 p-1 bg-slate-200/70 rounded-xl"
          role="navigation"
          aria-label="Mobil navigatsiya"
        >
          {mobileTabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectTab(tab.id)}
                aria-current={active ? 'page' : undefined}
                className={`px-1.5 py-2 text-[11px] font-semibold rounded-lg transition-colors whitespace-nowrap truncate text-center ${
                  active
                    ? 'bg-white text-blue-600 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center justify-between gap-3 bg-blue-50 border border-blue-200 text-blue-900 rounded-xl px-4 py-3 text-sm"
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2
                className="w-4 h-4 text-blue-600 shrink-0"
                aria-hidden="true"
              />
              <span className="font-medium">{toastMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              aria-label="Bildirishnomani yopish"
              className="p-1 text-blue-700 hover:bg-blue-100 rounded-md"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {(activeTab === 'library' || activeTab === 'saved') && (
          <NotesLibrary
            notes={filteredNotes}
            totalNotesCount={state.notes.length}
            totalQuestionsCount={state.questions.length}
            totalDownloadsCount={totalDownloads}
            currentUserPoints={currentUserPoints}
            savedNoteIds={state.savedNoteIds}
            onlySaved={activeTab === 'saved'}
            query={query}
            subject={subject}
            grade={grade}
            type={type}
            sortBy={sortBy}
            onQueryChange={setQuery}
            onSubjectChange={setSubject}
            onGradeChange={setGrade}
            onTypeChange={setType}
            onSortChange={setSortBy}
            onResetFilters={handleResetFilters}
            onOpenNote={(note) => setSelectedNoteId(note.id)}
            onToggleSave={(id) =>
              setState((prev) => toggleNoteSaved(prev, id))
            }
            onGoToQA={() => handleSelectTab('qa')}
          />
        )}

        {activeTab === 'qa' && (
          <PeerQAView
            questions={state.questions}
            defaultAuthor={state.currentUserName}
            upvotedQuestionIds={state.upvotedQuestionIds}
            upvotedAnswerIds={state.upvotedAnswerIds}
            onSubmitQuestion={handleQuestionSubmit}
            onSubmitAnswer={handleAnswerSubmit}
            onToggleQuestionUpvote={(id) =>
              setState((prev) => toggleQuestionUpvote(prev, id))
            }
            onToggleAnswerUpvote={(qId, aId) =>
              setState((prev) => toggleAnswerUpvote(prev, qId, aId))
            }
          />
        )}

        {activeTab === 'leaderboard' && (
          <LeaderboardView
            contributors={state.contributors}
            currentUserName={state.currentUserName}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            NoteShare — 7–11-sinf o‘quvchilari uchun ochiq konspektlar va
            savol-javob hamjamiyati.
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleSelectTab('library')}
              className="hover:text-slate-900 transition-colors"
            >
              Kutubxona
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab('qa')}
              className="hover:text-slate-900 transition-colors"
            >
              Savol-Javob
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab('leaderboard')}
              className="hover:text-slate-900 transition-colors"
            >
              Reyting
            </button>
          </div>
        </div>
      </footer>

      <NoteReaderModal
        note={selectedNote}
        isLiked={
          selectedNote ? state.likedNoteIds.includes(selectedNote.id) : false
        }
        isSaved={
          selectedNote ? state.savedNoteIds.includes(selectedNote.id) : false
        }
        onClose={() => setSelectedNoteId(null)}
        onToggleLike={(id) => setState((prev) => toggleNoteLike(prev, id))}
        onToggleSave={(id) => setState((prev) => toggleNoteSaved(prev, id))}
        onDownload={(id) =>
          setState((prev) => incrementNoteDownload(prev, id))
        }
      />

      <UploadNoteModal
        isOpen={isUploadOpen}
        defaultAuthor={state.currentUserName}
        onClose={() => setIsUploadOpen(false)}
        onSubmit={handleUploadSubmit}
      />
    </div>
  );
}
