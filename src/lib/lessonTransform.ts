// Compact lesson transform — derives kept vocab/sentences from what the
// practice & quiz actually use, so the learner never sees an exercise that
// references material the lesson never taught.
import type { LessonContent, ExerciseItem, QuizItem, VocabItem, SentenceItem } from './a1-lessons';

// سقوف متدرجة حسب المستوى: دروس المبتدئ تبقى قصيرة، والمستويات العليا
// تحتفظ بعمق المحتوى المكتوب (كانت 3 كلمات لكل درس بكل المستويات).
const LEVEL_CAPS: Record<string, { vocab: number; sentences: number; exercises: number; quiz: number }> = {
  A1: { vocab: 5, sentences: 2, exercises: 4, quiz: 2 },
  A2: { vocab: 5, sentences: 2, exercises: 4, quiz: 2 },
  B1: { vocab: 6, sentences: 3, exercises: 5, quiz: 2 },
  B2: { vocab: 7, sentences: 3, exercises: 5, quiz: 3 },
  C1: { vocab: 8, sentences: 3, exercises: 6, quiz: 3 },
  C2: { vocab: 8, sentences: 3, exercises: 6, quiz: 3 },
};
const capsFor = (lessonId: string) => LEVEL_CAPS[lessonId.slice(0, 2)] ?? LEVEL_CAPS.B2;
const MIN_VOCAB = 2;
const MIN_SENTENCES = 1;

const norm = (s: string | undefined | null) =>
  (s || '').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').trim();

const tokens = (s: string | undefined | null) => {
  const n = norm(s);
  if (!n) return [] as string[];
  return [n, ...n.split(/\s+/).filter((t) => t.length > 1)];
};

/** Every English/Arabic text bit an exercise references. */
function collectExerciseTexts(ex: ExerciseItem): string[] {
  const out: string[] = [];
  const d = ex.data || {};
  if (d.answer) out.push(d.answer);
  if (d.alternatives) out.push(...d.alternatives);
  if (d.options) out.push(...d.options);
  if (d.words) out.push(...d.words);
  if (d.pairs) d.pairs.forEach((p) => { out.push(p.english); out.push(p.arabic); });
  if (ex.promptEn) out.push(ex.promptEn);
  return out;
}

function exerciseTokenSet(ex: ExerciseItem): Set<string> {
  const set = new Set<string>();
  collectExerciseTexts(ex).forEach((t) => tokens(t).forEach((tok) => set.add(tok)));
  return set;
}

function vocabTokenSet(v: VocabItem): Set<string> {
  const set = new Set<string>();
  [v.english, v.arabic, v.example, v.exampleAr].forEach((t) =>
    tokens(t).forEach((tok) => set.add(tok))
  );
  return set;
}

function sentenceTokenSet(s: SentenceItem): Set<string> {
  const set = new Set<string>();
  [s.english, s.arabic].forEach((t) => tokens(t).forEach((tok) => set.add(tok)));
  return set;
}

const intersects = (a: Set<string>, b: Set<string>) => {
  for (const t of a) if (b.has(t)) return true;
  return false;
};

function buildSpeakingExercise(
  vocab: VocabItem[],
  sentences: SentenceItem[]
): ExerciseItem | null {
  const sentence = sentences[0]?.english || vocab[0]?.example || vocab[0]?.english;
  if (!sentence) return null;
  const arabicHint =
    sentences[0]?.arabic || vocab[0]?.exampleAr || vocab[0]?.arabic || '';
  return {
    type: 'speaking' as ExerciseItem['type'],
    promptAr: 'انطق الجملة التالية بالإنجليزية',
    promptEn: arabicHint,
    data: { answer: sentence },
  };
}

const cache = new Map<string, LessonContent>();

export function compactLesson(lesson: LessonContent): LessonContent {
  if (cache.has(lesson.lessonId)) return cache.get(lesson.lessonId)!;

  const caps = capsFor(lesson.lessonId);
  const allVocab = lesson.vocab || [];
  const allSentences = lesson.sentences || [];
  const allExercises = lesson.exercises || [];
  const allQuiz = (lesson.quiz || []) as QuizItem[];

  // 1) نعلّم حصة المفردات والجمل حسب المستوى (بدل قصّ الكل إلى 3 كلمات).
  const vocab = allVocab.slice(0, caps.vocab);
  const sentences = allSentences.slice(0, Math.max(MIN_SENTENCES, caps.sentences));

  if (vocab.length < MIN_VOCAB && allVocab.length > vocab.length) {
    vocab.push(...allVocab.slice(vocab.length, MIN_VOCAB));
  }
  if (sentences.length < MIN_SENTENCES && allSentences.length > sentences.length) {
    sentences.push(...allSentences.slice(sentences.length, MIN_SENTENCES));
  }

  // 2) مجموعة ما تم تعليمه فعلاً
  const taughtTokens = new Set<string>();
  vocab.forEach((v) => vocabTokenSet(v).forEach((t) => taughtTokens.add(t)));
  sentences.forEach((s) => sentenceTokenSet(s).forEach((t) => taughtTokens.add(t)));

  const isCovered = (ex: ExerciseItem): boolean => {
    const texts = collectExerciseTexts(ex);
    if (texts.length === 0) return true;
    return intersects(exerciseTokenSet(ex), taughtTokens);
  };

  // 3) اختيار التمارين والاختبار: المرتبط بالمفردات المُعلَّمة أولاً
  const rank = <T extends ExerciseItem>(arr: T[]) =>
    arr
      .map((e, i) => ({ e, i, score: isCovered(e) ? 1 : 0 }))
      .sort((a, b) => b.score - a.score || a.i - b.i);

  const exercises = rank(allExercises)
    .filter((x) => x.score === 1)
    .slice(0, caps.exercises)
    .map((x) => x.e);

  // إن لم يكفِ، نضيف تمارين بديلة حتى لا يبقى القسم فارغاً
  if (exercises.length < Math.min(3, allExercises.length)) {
    for (const item of rank(allExercises)) {
      if (exercises.length >= caps.exercises) break;
      if (!exercises.includes(item.e)) exercises.push(item.e);
    }
  }

  let quiz = rank(allQuiz)
    .filter((x) => x.score === 1)
    .slice(0, caps.quiz)
    .map((x) => x.e);
  if (quiz.length === 0 && allQuiz.length > 0) {
    quiz = allQuiz.slice(0, caps.quiz);
  }
  // بعض الدروس القديمة بلا اختبار — نشتق اختباراً من التمارين حتى لا ينهار المشغّل
  if (quiz.length === 0 && exercises.length > 0) {
    quiz = exercises
      .filter((e) => e.type !== 'speaking')
      .slice(0, Math.max(1, caps.quiz))
      .map((e) => ({ ...e, points: 10 })) as QuizItem[];
  }

  // لا نكرر تمرين النطق إذا كان الدرس يحتوي واحداً أصلاً
  const hasSpeaking = exercises.some((e) => e.type === 'speaking');
  const speaking = hasSpeaking ? null : buildSpeakingExercise(vocab, sentences);
  if (speaking && exercises.length < caps.exercises + 1) exercises.push(speaking);

  const compact: LessonContent = {
    ...lesson,
    vocab,
    sentences,
    exercises,
    quiz,
    passingScore: 50,
  };
  cache.set(lesson.lessonId, compact);
  return compact;
}
