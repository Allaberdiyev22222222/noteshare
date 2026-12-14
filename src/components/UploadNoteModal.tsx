import React, { useEffect, useState } from 'react';
import { Award, X } from 'lucide-react';
import { GRADES, NOTE_TYPES, SUBJECTS } from '../data/seedData';
import type { Grade, NoteType, Subject, UploadNoteInput } from '../types/noteshare';
import {
  POINTS_FOR_NOTE_UPLOAD,
  type NoteValidationErrors,
  validateNoteInput,
} from '../utils/noteshareLogic';

interface UploadNoteModalProps {
  isOpen: boolean;
  defaultAuthor: string;
  onClose: () => void;
  onSubmit: (input: UploadNoteInput) => void;
}

export function UploadNoteModal({
  isOpen,
  defaultAuthor,
  onClose,
  onSubmit,
}: UploadNoteModalProps) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState<Subject>('Matematika');
  const [grade, setGrade] = useState<Grade>(10);
  const [type, setType] = useState<NoteType>('Konspekt');
  const [author, setAuthor] = useState(defaultAuthor);
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [errors, setErrors] = useState<NoteValidationErrors>({});

  useEffect(() => {
    if (isOpen) {
      setAuthor(defaultAuthor);
      setErrors({});
    }
  }, [isOpen, defaultAuthor]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const payload: UploadNoteInput = {
      title,
      subject,
      grade,
      type,
      author,
      summary,
      content,
    };
    const nextErrors = validateNoteInput(payload);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSubmit(payload);
    setTitle('');
    setSummary('');
    setContent('');
    setErrors({});
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[92vh] flex flex-col bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-200">
          <div>
            <h2
              id="upload-modal-title"
              className="text-lg sm:text-xl font-bold text-slate-900"
            >
              Yangi material yuklash
            </h2>
            <p className="mt-1 text-sm text-slate-600 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
              <span>
                Har bir yuklangan konspekt uchun +{POINTS_FOR_NOTE_UPLOAD} reyting bali beriladi
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Yuklash oynasini yopish"
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          <div>
            <label
              htmlFor="note-title"
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Sarlavha
            </label>
            <input
              id="note-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Masalan: Trigonometriya asosiy formulalari"
              aria-invalid={Boolean(errors.title)}
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
            />
            {errors.title && (
              <p className="mt-1 text-xs text-red-600">{errors.title}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="note-subject"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Fan
              </label>
              <select
                id="note-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value as Subject)}
                className="w-full px-3 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {SUBJECTS.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="note-grade"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Sinf
              </label>
              <select
                id="note-grade"
                value={grade}
                onChange={(e) => setGrade(Number(e.target.value) as Grade)}
                className="w-full px-3 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {GRADES.map((g) => (
                  <option key={g} value={g}>
                    {g}-sinf
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="note-type"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Material turi
              </label>
              <select
                id="note-type"
                value={type}
                onChange={(e) => setType(e.target.value as NoteType)}
                className="w-full px-3 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {NOTE_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="note-author"
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Muallif ismi
            </label>
            <input
              id="note-author"
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Ism va familiyangiz"
              aria-invalid={Boolean(errors.author)}
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            {errors.author && (
              <p className="mt-1 text-xs text-red-600">{errors.author}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="note-summary"
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Qisqacha mazmun
            </label>
            <input
              id="note-summary"
              type="text"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Material nima haqida ekanini 1–2 gapda yozing"
              aria-invalid={Boolean(errors.summary)}
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            {errors.summary && (
              <p className="mt-1 text-xs text-red-600">{errors.summary}</p>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="note-content"
                className="block text-sm font-medium text-slate-800"
              >
                Asosiy konspekt matni
              </label>
              <span className="text-xs text-slate-500">
                Markdown (# sarlavha, - ro‘yxat, **qalin**) qo‘llab-quvvatlanadi
              </span>
            </div>
            <textarea
              id="note-content"
              rows={6}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={`# Mavzu nomi\n\nAsosiy tushunchalar va formulalarni bu yerga yozing...`}
              aria-invalid={Boolean(errors.content)}
              className="w-full px-3.5 py-2.5 text-sm font-mono text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            {errors.content && (
              <p className="mt-1 text-xs text-red-600">{errors.content}</p>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Bekor qilish
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Nashr qilish (+{POINTS_FOR_NOTE_UPLOAD} ball)
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
