import { useState } from 'react';
import {
  BookOpen,
  Bookmark,
  Download,
  FileText,
  RotateCcw,
  Search,
  ThumbsUp,
} from 'lucide-react';
import { GRADES, NOTE_TYPES, SUBJECTS } from '../data/seedData';
import type {
  Grade,
  NoteType,
  SortOption,
  StudyNote,
  Subject,
} from '../types/noteshare';

interface NotesLibraryProps {
  notes: StudyNote[];
  totalNotesCount: number;
  totalQuestionsCount: number;
  totalDownloadsCount: number;
  currentUserPoints: number;
  savedNoteIds: string[];
  onlySaved: boolean;
  query: string;
  subject: Subject | 'Barchasi';
  grade: Grade | 'Barchasi';
  type: NoteType | 'Barchasi';
  sortBy: SortOption;
  onQueryChange: (val: string) => void;
  onSubjectChange: (val: Subject | 'Barchasi') => void;
  onGradeChange: (val: Grade | 'Barchasi') => void;
  onTypeChange: (val: NoteType | 'Barchasi') => void;
  onSortChange: (val: SortOption) => void;
  onResetFilters: () => void;
  onOpenNote: (note: StudyNote) => void;
  onToggleSave: (noteId: string) => void;
  onGoToQA: () => void;
}

const HERO_IMAGE_PATH =
  '/src/assets/images/hero_noteshare_study_1797237065348.jpg';

const SUBJECT_ACCENT: Record<Subject, string> = {
  Matematika: 'text-blue-700',
  Informatika: 'text-sky-700',
  Fizika: 'text-indigo-700',
  Tarix: 'text-amber-700',
  'Ingliz tili': 'text-teal-700',
};

export function NotesLibrary({
  notes,
  totalNotesCount,
  totalQuestionsCount,
  totalDownloadsCount,
  currentUserPoints,
  savedNoteIds,
  onlySaved,
  query,
  subject,
  grade,
  type,
  sortBy,
  onQueryChange,
  onSubjectChange,
  onGradeChange,
  onTypeChange,
  onSortChange,
  onResetFilters,
  onOpenNote,
  onToggleSave,
  onGoToQA,
}: NotesLibraryProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const hasActiveFilters =
    query.trim() !== '' ||
    subject !== 'Barchasi' ||
    grade !== 'Barchasi' ||
    type !== 'Barchasi';

  return (
    <div className="space-y-8">
      {!onlySaved && (
        <section
          aria-label="Kirish"
          className="space-y-5"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-wide text-blue-700">
                  7–11-sinflar uchun hamkorlikda o‘qish platformasi
                </p>
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight text-balance">
                  Imtihonlarga tayyorlanish uchun sara konspektlar va testlar
                </h1>
                <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                  Fanlar va sinflar kesimida tekshirilgan dars konspektlari,
                  formulalar varaqalari hamda amaliy test to‘plamlarini toping,
                  o‘z bilimingizni ulashing va reyting ballarini to‘plang.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#kutubxona-katalog"
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  Materiallarni ko‘rish
                </a>
                <button
                  type="button"
                  onClick={onGoToQA}
                  className="px-5 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  Savol-javobga o‘tish
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-slate-200 overflow-hidden bg-slate-100 min-h-[220px] lg:min-h-0">
              {!heroImgFailed ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="O‘quv konspektlari, geometrik chizmalar va marker bilan bezatilgan ish stoli"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-blue-50 via-white to-amber-50 text-center gap-3">
                  <BookOpen className="w-10 h-10 text-blue-600" aria-hidden="true" />
                  <p className="text-sm font-medium text-slate-700">
                    NoteShare o‘quv materiallari kutubxonasi
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl px-5 py-4">
              <p className="text-xs font-medium text-slate-500">
                Jami materiallar
              </p>
              <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
                {totalNotesCount}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl px-5 py-4">
              <p className="text-xs font-medium text-slate-500">
                Faol savol-javoblar
              </p>
              <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
                {totalQuestionsCount}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl px-5 py-4">
              <p className="text-xs font-medium text-slate-500">
                Jami yuklab olishlar
              </p>
              <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
                {totalDownloadsCount}
              </p>
            </div>
            <div className="bg-amber-50/70 border border-amber-200 rounded-xl px-5 py-4">
              <p className="text-xs font-medium text-amber-800">
                Sizning reyting balingiz
              </p>
              <p className="mt-1 text-2xl font-bold text-amber-900 tabular-nums">
                {currentUserPoints} ball
              </p>
            </div>
          </div>
        </section>
      )}

      <section
        id="kutubxona-katalog"
        aria-label={onlySaved ? 'Saqlangan materiallar' : 'Konspektlar katalogi'}
        className="space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {onlySaved ? 'Saqlangan materiallar' : 'Konspektlar va testlar kutubxonasi'}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {onlySaved
                ? 'Tez takrorlash uchun saqlab qo‘ygan konspekt va formulalaringiz.'
                : 'Fan, sinf va material turi bo‘yicha qulay qidiruv.'}
            </p>
          </div>
          <p className="text-sm text-slate-500 tabular-nums shrink-0">
            Topildi: <span className="font-semibold text-slate-900">{notes.length}</span> ta material
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-8 relative">
              <label htmlFor="library-search" className="sr-only">
                Mavzu, fan yoki muallif bo‘yicha qidirish
              </label>
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="library-search"
                type="search"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="Mavzu, fan yoki muallif bo‘yicha qidirish..."
                className="w-full pl-10 pr-4 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
              />
            </div>

            <div className="md:col-span-4 flex items-center gap-2">
              <label htmlFor="library-sort" className="sr-only">
                Saralash tartibi
              </label>
              <select
                id="library-sort"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="w-full px-3.5 py-2.5 text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="newest">Saralash: Eng yangi</option>
                <option value="downloads">Saralash: Ko‘p yuklangan</option>
                <option value="likes">Saralash: Eng foydali</option>
              </select>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  title="Filtrlarni tozalash"
                  aria-label="Filtrlarni tozalash"
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Tozalash</span>
                </button>
              )}
            </div>
          </div>

          <div className="space-y-3 pt-1 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 w-12 shrink-0">
                Fan:
              </span>
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Fan bo‘yicha filtrlash">
                {(['Barchasi', ...SUBJECTS] as const).map((sub) => {
                  const active = subject === sub;
                  return (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => onSubjectChange(sub)}
                      aria-pressed={active}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {sub}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-500 w-12 shrink-0">
                  Sinf:
                </span>
                <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Sinf bo‘yicha filtrlash">
                  <button
                    type="button"
                    onClick={() => onGradeChange('Barchasi')}
                    aria-pressed={grade === 'Barchasi'}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      grade === 'Barchasi'
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    Barchasi
                  </button>
                  {GRADES.map((g) => {
                    const active = grade === g;
                    return (
                      <button
                        key={g}
                        type="button"
                        onClick={() => onGradeChange(g)}
                        aria-pressed={active}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {g}-sinf
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-500 shrink-0">
                  Tur:
                </span>
                <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Material turi bo‘yicha filtrlash">
                  {(['Barchasi', ...NOTE_TYPES] as const).map((t) => {
                    const active = type === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => onTypeChange(t)}
                        aria-pressed={active}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-amber-600 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {notes.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
            <FileText className="w-10 h-10 text-slate-400 mx-auto" aria-hidden="true" />
            <h3 className="text-lg font-semibold text-slate-900">
              {onlySaved
                ? 'Hozircha saqlangan materiallar yo‘q'
                : 'Mos keluvchi material topilmadi'}
            </h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              {onlySaved
                ? 'Kutubxonadan kerakli konspektlarni tanlab «Saqlash» tugmasini bosing.'
                : 'Qidiruv so‘zini o‘zgartirib ko‘ring yoki tanlangan filtrlarni tozalang.'}
            </p>
            {hasActiveFilters && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="px-4 py-2 text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                >
                  Filtrlarni tozalash
                </button>
              </div>
            )}
          </div>
        ) : (
          <div
            data-testid="notes-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {notes.map((note) => {
              const isSaved = savedNoteIds.includes(note.id);
              return (
                <article
                  key={note.id}
                  className="bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-slate-500">
                        <span className={`font-semibold ${SUBJECT_ACCENT[note.subject]}`}>
                          {note.subject}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{note.grade}-sinf</span>
                        <span aria-hidden="true">·</span>
                        <span>{note.type}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleSave(note.id)}
                        aria-pressed={isSaved}
                        aria-label={
                          isSaved
                            ? `Saqlanganlardan olib tashlash: ${note.title}`
                            : `Saqlash: ${note.title}`
                        }
                        className={`p-1.5 rounded-lg transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                          isSaved
                            ? 'text-amber-600 bg-amber-50 hover:bg-amber-100'
                            : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <Bookmark
                          className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenNote(note)}
                      className="text-left block w-full group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md"
                    >
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                        {note.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 line-clamp-3 leading-relaxed">
                        {note.summary}
                      </p>
                    </button>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-800 truncate">
                        {note.author}
                      </p>
                      <div className="mt-0.5 flex items-center gap-3 text-xs text-slate-500 tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <Download className="w-3.5 h-3.5" aria-hidden="true" />
                          {note.downloads}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <ThumbsUp className="w-3.5 h-3.5" aria-hidden="true" />
                          {note.likes}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenNote(note)}
                      aria-label={`O‘qish: ${note.title}`}
                      className="px-3.5 py-2 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      Ko‘rish
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
