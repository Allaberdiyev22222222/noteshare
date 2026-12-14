import React, { useState } from 'react';
import {
  ArrowBigUp,
  MessageSquare,
  Plus,
  Send,
} from 'lucide-react';
import { GRADES, SUBJECTS } from '../data/seedData';
import type {
  AskQuestionInput,
  Grade,
  PeerQuestion,
  Subject,
} from '../types/noteshare';
import {
  POINTS_FOR_ANSWER,
  POINTS_FOR_QUESTION,
  type QuestionValidationErrors,
  validateAnswerInput,
  validateQuestionInput,
} from '../utils/noteshareLogic';

interface PeerQAViewProps {
  questions: PeerQuestion[];
  defaultAuthor: string;
  upvotedQuestionIds: string[];
  upvotedAnswerIds: string[];
  onSubmitQuestion: (input: AskQuestionInput) => void;
  onSubmitAnswer: (
    questionId: string,
    author: string,
    grade: Grade,
    content: string
  ) => void;
  onToggleQuestionUpvote: (questionId: string) => void;
  onToggleAnswerUpvote: (questionId: string, answerId: string) => void;
}

export function PeerQAView({
  questions,
  defaultAuthor,
  upvotedQuestionIds,
  upvotedAnswerIds,
  onSubmitQuestion,
  onSubmitAnswer,
  onToggleQuestionUpvote,
  onToggleAnswerUpvote,
}: PeerQAViewProps) {
  const [showAskForm, setShowAskForm] = useState(false);
  const [subjectFilter, setSubjectFilter] = useState<Subject | 'Barchasi'>(
    'Barchasi'
  );
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'unanswered' | 'answered'
  >('all');

  const [qTitle, setQTitle] = useState('');
  const [qSubject, setQSubject] = useState<Subject>('Matematika');
  const [qGrade, setQGrade] = useState<Grade>(10);
  const [qDetails, setQDetails] = useState('');
  const [qAuthor, setQAuthor] = useState(defaultAuthor);
  const [qErrors, setQErrors] = useState<QuestionValidationErrors>({});

  const [answerDrafts, setAnswerDrafts] = useState<Record<string, string>>({});
  const [answerErrors, setAnswerErrors] = useState<Record<string, string>>({});

  const filteredQuestions = questions.filter((q) => {
    if (subjectFilter !== 'Barchasi' && q.subject !== subjectFilter) {
      return false;
    }
    if (statusFilter === 'unanswered' && q.answers.length > 0) {
      return false;
    }
    if (statusFilter === 'answered' && q.answers.length === 0) {
      return false;
    }
    return true;
  });

  const handleQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: AskQuestionInput = {
      title: qTitle,
      subject: qSubject,
      grade: qGrade,
      details: qDetails,
      author: qAuthor,
    };
    const errs = validateQuestionInput(payload);
    if (Object.keys(errs).length > 0) {
      setQErrors(errs);
      return;
    }
    onSubmitQuestion(payload);
    setQTitle('');
    setQDetails('');
    setQErrors({});
    setShowAskForm(false);
  };

  const handleAnswerSubmit = (e: React.FormEvent, questionId: string) => {
    e.preventDefault();
    const draft = answerDrafts[questionId] ?? '';
    const err = validateAnswerInput(draft);
    if (err) {
      setAnswerErrors((prev) => ({ ...prev, [questionId]: err }));
      return;
    }
    onSubmitAnswer(questionId, defaultAuthor, 10, draft);
    setAnswerDrafts((prev) => ({ ...prev, [questionId]: '' }));
    setAnswerErrors((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Savol-Javob hamjamiyati
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Qiyin mavzular bo‘yicha savol bering, tengdoshlaringizga yordam
            bering va foydali javoblar uchun ball yig‘ing.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAskForm((prev) => !prev)}
          aria-expanded={showAskForm}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>{showAskForm ? 'Formani yopish' : 'Savol berish'}</span>
        </button>
      </div>

      {showAskForm && (
        <form
          onSubmit={handleQuestionSubmit}
          noValidate
          className="bg-white border border-blue-200 rounded-2xl p-5 sm:p-6 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-slate-900">
              Yangi savol berish
            </h2>
            <span className="text-xs font-medium text-amber-700">
              Savol uchun +{POINTS_FOR_QUESTION} ball
            </span>
          </div>

          <div>
            <label
              htmlFor="qa-title"
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Savol sarlavhasi
            </label>
            <input
              id="qa-title"
              type="text"
              value={qTitle}
              onChange={(e) => setQTitle(e.target.value)}
              placeholder="Masalan: Integral hisobda o‘zgaruvchini almashtirish qanday ishlaydi?"
              aria-invalid={Boolean(qErrors.title)}
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            {qErrors.title && (
              <p className="mt-1 text-xs text-red-600">{qErrors.title}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="qa-subject"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Fan
              </label>
              <select
                id="qa-subject"
                value={qSubject}
                onChange={(e) => setQSubject(e.target.value as Subject)}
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
                htmlFor="qa-grade"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Sinf
              </label>
              <select
                id="qa-grade"
                value={qGrade}
                onChange={(e) => setQGrade(Number(e.target.value) as Grade)}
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
                htmlFor="qa-author"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Ismingiz
              </label>
              <input
                id="qa-author"
                type="text"
                value={qAuthor}
                onChange={(e) => setQAuthor(e.target.value)}
                aria-invalid={Boolean(qErrors.author)}
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              {qErrors.author && (
                <p className="mt-1 text-xs text-red-600">{qErrors.author}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="qa-details"
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Batafsil izoh
            </label>
            <textarea
              id="qa-details"
              rows={3}
              value={qDetails}
              onChange={(e) => setQDetails(e.target.value)}
              placeholder="Qaysi qismida qiynalayotganingizni yozing..."
              aria-invalid={Boolean(qErrors.details)}
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            {qErrors.details && (
              <p className="mt-1 text-xs text-red-600">{qErrors.details}</p>
            )}
          </div>

          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowAskForm(false)}
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg"
            >
              Bekor qilish
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg"
            >
              Savolni joylash
            </button>
          </div>
        </form>
      )}

      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Savollarni fan bo‘yicha filtrlash">
          {(['Barchasi', ...SUBJECTS] as const).map((sub) => {
            const active = subjectFilter === sub;
            return (
              <button
                key={sub}
                type="button"
                onClick={() => setSubjectFilter(sub)}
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

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Javob holati">
          {[
            { id: 'all', label: 'Barchasi' },
            { id: 'unanswered', label: 'Javobsiz' },
            { id: 'answered', label: 'Javob berilgan' },
          ].map((item) => {
            const active = statusFilter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setStatusFilter(item.id as 'all' | 'unanswered' | 'answered')
                }
                aria-pressed={active}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-5" data-testid="qa-list">
        {filteredQuestions.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-2">
            <MessageSquare className="w-8 h-8 text-slate-400 mx-auto" aria-hidden="true" />
            <p className="text-base font-semibold text-slate-900">
              Ushbu filtr bo‘yicha savollar topilmadi
            </p>
            <p className="text-sm text-slate-600">
              Boshqa fanni tanlang yoki yangi savol bering.
            </p>
          </div>
        ) : (
          filteredQuestions.map((question) => {
            const isQuestionUpvoted = upvotedQuestionIds.includes(question.id);
            const draft = answerDrafts[question.id] ?? '';
            const draftError = answerErrors[question.id];

            return (
              <article
                key={question.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2 min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-slate-500">
                      <span className="text-blue-700 font-semibold">
                        {question.subject}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{question.grade}-sinf</span>
                      <span aria-hidden="true">·</span>
                      <span>{question.author}</span>
                      <span aria-hidden="true">·</span>
                      <span>{question.createdAt}</span>
                    </div>

                    <h2 className="text-lg font-bold text-slate-900 leading-snug">
                      {question.title}
                    </h2>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {question.details}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleQuestionUpvote(question.id)}
                    aria-pressed={isQuestionUpvoted}
                    aria-label={`Savolga ovoz berish: ${question.title}`}
                    className={`inline-flex flex-col items-center justify-center px-3 py-2 rounded-xl border transition-colors shrink-0 min-w-[56px] ${
                      isQuestionUpvoted
                        ? 'border-blue-300 bg-blue-50 text-blue-700'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <ArrowBigUp
                      className={`w-5 h-5 ${isQuestionUpvoted ? 'fill-current' : ''}`}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-bold tabular-nums">
                      {question.upvotes}
                    </span>
                  </button>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-semibold text-slate-500 tabular-nums">
                      Javoblar ({question.answers.length})
                    </h3>
                    {question.answers.length === 0 && (
                      <span className="text-xs font-medium text-amber-700">
                        Birinchi bo‘lib javob bering (+{POINTS_FOR_ANSWER} ball)
                      </span>
                    )}
                  </div>

                  {question.answers.length > 0 && (
                    <div className="divide-y divide-slate-100 rounded-xl bg-slate-50/80 px-4">
                      {question.answers.map((ans) => {
                        const isAnsUpvoted = upvotedAnswerIds.includes(ans.id);
                        return (
                          <div
                            key={ans.id}
                            className="py-3.5 flex items-start justify-between gap-4"
                          >
                            <div className="space-y-1.5 min-w-0">
                              <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                                <span className="font-semibold text-slate-900">
                                  {ans.author}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>{ans.authorGrade}-sinf</span>
                                <span aria-hidden="true">·</span>
                                <span>{ans.createdAt}</span>
                              </div>
                              <p className="text-sm text-slate-700 leading-relaxed">
                                {ans.content}
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                onToggleAnswerUpvote(question.id, ans.id)
                              }
                              aria-pressed={isAnsUpvoted}
                              aria-label={`${ans.author} javobini foydali deb belgilash`}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                                isAnsUpvoted
                                  ? 'border-amber-300 bg-amber-50 text-amber-800'
                                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                              }`}
                            >
                              <ArrowBigUp
                                className={`w-4 h-4 ${isAnsUpvoted ? 'fill-current' : ''}`}
                                aria-hidden="true"
                              />
                              <span>Foydali</span>
                              <span className="tabular-nums">{ans.upvotes}</span>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <form
                    onSubmit={(e) => handleAnswerSubmit(e, question.id)}
                    noValidate
                    className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-start gap-2.5"
                  >
                    <div className="flex-1">
                      <label
                        htmlFor={`answer-input-${question.id}`}
                        className="sr-only"
                      >
                        Javobingizni yozing
                      </label>
                      <input
                        id={`answer-input-${question.id}`}
                        type="text"
                        value={draft}
                        onChange={(e) =>
                          setAnswerDrafts((prev) => ({
                            ...prev,
                            [question.id]: e.target.value,
                          }))
                        }
                        placeholder="Foydali javobingizni yozing..."
                        aria-invalid={Boolean(draftError)}
                        className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                      {draftError && (
                        <p className="mt-1 text-xs text-red-600">
                          {draftError}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Javob yuborish</span>
                    </button>
                  </form>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
