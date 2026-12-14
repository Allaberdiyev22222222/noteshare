import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialState } from '../data/seedData';
import {
  POINTS_FOR_ANSWER,
  POINTS_FOR_NOTE_UPLOAD,
  POINTS_FOR_UPVOTE,
  applyAnswerSubmit,
  applyNoteUpload,
  applyQuestionSubmit,
  computeLeaderboard,
  filterNotes,
  getBadgeForPoints,
  incrementNoteDownload,
  parseMarkdownBlocks,
  toggleAnswerUpvote,
  toggleNoteLike,
  validateAnswerInput,
  validateNoteInput,
  validateQuestionInput,
} from './noteshareLogic';

test('filterNotes filters by subject, grade, type, and search query', () => {
  const state = createInitialState();

  const mathNotes = filterNotes(state.notes, {
    query: '',
    subject: 'Matematika',
    grade: 'Barchasi',
    type: 'Barchasi',
    sortBy: 'newest',
  });
  assert.ok(mathNotes.length >= 2);
  assert.ok(mathNotes.every((n) => n.subject === 'Matematika'));

  const grade10Physics = filterNotes(state.notes, {
    query: 'kinematika',
    subject: 'Fizika',
    grade: 10,
    type: 'Formula/Qisqartma',
    sortBy: 'downloads',
  });
  assert.equal(grade10Physics.length, 1);
  assert.equal(grade10Physics[0].id, 'note-3');
});

test('validateNoteInput enforces required fields and lengths', () => {
  const badErrors = validateNoteInput({
    title: 'abc',
    subject: 'Matematika',
    grade: 8,
    type: 'Konspekt',
    author: 'A',
    summary: 'Qisqa',
    content: 'Kam matn',
  });
  assert.ok(badErrors.title);
  assert.ok(badErrors.author);
  assert.ok(badErrors.summary);
  assert.ok(badErrors.content);

  const okErrors = validateNoteInput({
    title: 'Trigonometriya asosiy ayniyatlari',
    subject: 'Matematika',
    grade: 10,
    type: 'Formula/Qisqartma',
    author: 'Azizbek Karimov',
    summary: 'Sinus va kosinus funksiyalari uchun barcha asosiy formulalar.',
    content: '# Trigonometriya\n\nsin^2(x) + cos^2(x) = 1 asosiy ayniyat hisoblanadi.',
  });
  assert.deepEqual(okErrors, {});
});

test('applyNoteUpload adds note to top and awards rating points', () => {
  const initial = createInitialState();
  const beforeUser = initial.contributors.find(
    (c) => c.name === 'Azizbek Karimov'
  );
  assert.ok(beforeUser);

  const { nextState, createdNote } = applyNoteUpload(
    initial,
    {
      title: 'Tenglamalar sistemasi yechish usullari',
      subject: 'Matematika',
      grade: 9,
      type: 'Konspekt',
      author: 'Azizbek Karimov',
      summary: 'O‘rniga qo‘yish va qo‘shish usullari bo‘yicha qisqa dars.',
      content: '# Tenglamalar sistemasi\n\nIkkita noma’lumli chiziqli tenglamalar sistemasi.',
    },
    '2026-12-14'
  );

  assert.equal(nextState.notes[0].id, createdNote.id);
  assert.equal(nextState.notes.length, initial.notes.length + 1);

  const afterUser = nextState.contributors.find(
    (c) => c.name === 'Azizbek Karimov'
  );
  assert.ok(afterUser);
  assert.equal(afterUser.points, beforeUser.points + POINTS_FOR_NOTE_UPLOAD);
  assert.equal(afterUser.sharedNotes, beforeUser.sharedNotes + 1);
});

test('Q&A submit, answer submit, and upvote adjust counts and leaderboard points', () => {
  const initial = createInitialState();
  const qErrors = validateQuestionInput({
    title: 'Qisqa',
    subject: 'Fizika',
    grade: 9,
    details: 'Kam',
    author: 'A',
  });
  assert.ok(qErrors.title && qErrors.details && qErrors.author);

  const { nextState: afterQ, createdQuestion } = applyQuestionSubmit(initial, {
    title: 'Arximed kuchi suyuqlik zichligiga qanday bog‘liq?',
    subject: 'Fizika',
    grade: 7,
    details: 'Tuzli suvda tuxum nega cho‘kmasligini formula bilan tushuntiring.',
    author: 'Azizbek Karimov',
  });
  assert.equal(afterQ.questions[0].id, createdQuestion.id);
  assert.equal(validateAnswerInput('ok'), 'Javob kamida 8 ta belgidan iborat bo‘lishi kerak.');

  const afterAns = applyAnswerSubmit(
    afterQ,
    createdQuestion.id,
    'Madina Rustamova',
    10,
    'Arximed kuchi F = ρ·g·V formulasi bilan topiladi, tuzli suv zichligi katta.'
  );
  const updatedQ = afterAns.questions.find((q) => q.id === createdQuestion.id);
  assert.ok(updatedQ);
  assert.equal(updatedQ.answers.length, 1);

  const madinaBefore = afterQ.contributors.find((c) => c.name === 'Madina Rustamova')!;
  const madinaAfterAns = afterAns.contributors.find((c) => c.name === 'Madina Rustamova')!;
  assert.equal(madinaAfterAns.points, madinaBefore.points + POINTS_FOR_ANSWER);
  assert.equal(madinaAfterAns.helpfulAnswers, madinaBefore.helpfulAnswers + 1);

  const afterUpvote = toggleAnswerUpvote(
    afterAns,
    createdQuestion.id,
    updatedQ.answers[0].id
  );
  const madinaAfterUpvote = afterUpvote.contributors.find(
    (c) => c.name === 'Madina Rustamova'
  )!;
  assert.equal(
    madinaAfterUpvote.points,
    madinaAfterAns.points + POINTS_FOR_UPVOTE
  );

  // Toggling off reverts the upvote cleanly
  const afterToggleOff = toggleAnswerUpvote(
    afterUpvote,
    createdQuestion.id,
    updatedQ.answers[0].id
  );
  const madinaReverted = afterToggleOff.contributors.find(
    (c) => c.name === 'Madina Rustamova'
  )!;
  assert.equal(madinaReverted.points, madinaAfterAns.points);
});

test('computeLeaderboard sorts by points descending and assigns badges', () => {
  const initial = createInitialState();
  const board = computeLeaderboard(initial.contributors);

  assert.equal(board[0].rank, 1);
  assert.ok(board[0].points >= board[1].points);
  assert.equal(getBadgeForPoints(300).label, 'Ustoz yordamchi');
  assert.equal(getBadgeForPoints(180).label, 'Faol bilimdon');
  assert.equal(getBadgeForPoints(100).label, 'Ilm izlovchi');
  assert.equal(getBadgeForPoints(30).label, 'Yangi ishtirokchi');
});

test('incrementNoteDownload and toggleNoteLike update note metrics', () => {
  const initial = createInitialState();
  const afterDownload = incrementNoteDownload(initial, 'note-1');
  assert.equal(
    afterDownload.notes.find((n) => n.id === 'note-1')!.downloads,
    initial.notes[0].downloads + 1
  );

  const afterLike = toggleNoteLike(afterDownload, 'note-1');
  assert.equal(
    afterLike.notes.find((n) => n.id === 'note-1')!.likes,
    initial.notes[0].likes + 1
  );
});

test('parseMarkdownBlocks parses headings, formulas, code, lists, and quotes', () => {
  const blocks = parseMarkdownBlocks(`# Sarlavha
## Bo‘lim
Oddiy matn.
\`\`\`formula
E = m·c^2
\`\`\`
- Birinchi
- Ikkinchi
> Muhim eslatma`);

  assert.equal(blocks[0].kind, 'h1');
  assert.equal(blocks[1].kind, 'h2');
  assert.equal(blocks[2].kind, 'p');
  assert.equal(blocks[3].kind, 'formula');
  assert.equal(blocks[4].kind, 'ul');
  assert.equal(blocks[5].kind, 'quote');
});
