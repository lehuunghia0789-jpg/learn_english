// src/lib/firestoreService.ts
import { db } from './firebase';
import {
  collection,
  getDocs,
  doc,
  getDoc,
  query,
  orderBy,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore';

export interface Course {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
}

interface Lesson {
  id: string;
  title: string;
  content: string; // This can be expanded to a more complex type if needed
  imageUrl?: string;
  audioUrl?: string;
}

interface Choice {
  text: string;
}

interface Question {
  id: string;
  questionText: string;
  type: 'multiple-choice' | 'fill-in-the-blank';
}

export interface MultipleChoiceQuestion extends Question {
  type: 'multiple-choice';
  choices: Choice[];
  correctAnswerIndex: number;
}

export interface FillInTheBlankQuestion extends Question {
  type: 'fill-in-the-blank';
  correctAnswer: string; // The exact answer for fill-in-the-blank
}

export interface VocabularyWord {
  id: string;
  word: string;
  phonetic: string;
  definition: string;
  partOfSpeech: string;
  exampleSentence: string;
  audioUrl?: string;
}

export interface UserProgress {
  userId: string;
  courseId: string;
  lessonId: string;
  completedAt: Date;
  score?: number; // Optional, for quiz scores
}

// Get all courses
export const getCourses = async (): Promise<Course[]> => {
  const coursesCollection = collection(db, 'courses');
  const q = query(coursesCollection, orderBy('name', 'asc'));
  const courseSnapshot = await getDocs(q);
  const courses: Course[] = [];
  courseSnapshot.forEach((doc) => {
    courses.push({ id: doc.id, ...doc.data() } as Course);
  });
  return courses;
};

// Get a single course by ID
export const getCourseById = async (courseId: string): Promise<Course | null> => {
  const courseDocRef = doc(db, 'courses', courseId);
  const courseDocSnap = await getDoc(courseDocRef);
  if (courseDocSnap.exists()) {
    return { id: courseDocSnap.id, ...courseDocSnap.data() } as Course;
  }
  return null;
};

// Add a new course
export const addCourse = async (courseData: Omit<Course, 'id'>) => {
  const coursesCollection = collection(db, 'courses');
  await addDoc(coursesCollection, courseData);
};

// Update an existing course
export const updateCourse = async (courseId: string, courseData: Partial<Omit<Course, 'id'>>) => {
  const courseDocRef = doc(db, 'courses', courseId);
  await updateDoc(courseDocRef, courseData);
};

// Delete a course
export const deleteCourse = async (courseId: string) => {
  const courseDocRef = doc(db, 'courses', courseId);
  await deleteDoc(courseDocRef);
};

// Get lessons for a specific course
export const getLessonsByCourseId = async (courseId: string): Promise<Lesson[]> => {
  const lessonsCollection = collection(db, 'courses', courseId, 'lessons');
  const q = query(lessonsCollection, orderBy('title', 'asc'));
  const lessonSnapshot = await getDocs(q);
  const lessons: Lesson[] = [];
  lessonSnapshot.forEach((doc) => {
    lessons.push({ id: doc.id, ...doc.data() } as Lesson);
  });
  return lessons;
};

// Get a single lesson by ID within a course
export const getLessonById = async (courseId: string, lessonId: string): Promise<Lesson | null> => {
  const lessonDocRef = doc(db, 'courses', courseId, 'lessons', lessonId);
  const lessonDocSnap = await getDoc(lessonDocRef);
  if (lessonDocSnap.exists()) {
    return { id: lessonDocSnap.id, ...lessonDocSnap.data() } as Lesson;
  }
  return null;
};

// Add a new lesson to a course
export const addLesson = async (courseId: string, lessonData: Omit<Lesson, 'id'>) => {
  const lessonsCollection = collection(db, 'courses', courseId, 'lessons');
  await addDoc(lessonsCollection, lessonData);
};

// Update an existing lesson in a course
export const updateLesson = async (courseId: string, lessonId: string, lessonData: Partial<Omit<Lesson, 'id'>>) => {
  const lessonDocRef = doc(db, 'courses', courseId, 'lessons', lessonId);
  await updateDoc(lessonDocRef, lessonData);
};

// Delete a lesson from a course
export const deleteLesson = async (courseId: string, lessonId: string) => {
  const lessonDocRef = doc(db, 'courses', courseId, 'lessons', lessonId);
  await deleteDoc(lessonDocRef);
};

// Get questions (exercises) for a specific lesson
export const getQuestionsByLessonId = async (
  courseId: string,
  lessonId: string
): Promise<(MultipleChoiceQuestion | FillInTheBlankQuestion)[]> => {
  const questionsCollection = collection(db, 'courses', courseId, 'lessons', lessonId, 'questions');
  const q = query(questionsCollection, orderBy('questionText', 'asc'));
  const questionSnapshot = await getDocs(q);
  const questions: (MultipleChoiceQuestion | FillInTheBlankQuestion)[] = [];
  questionSnapshot.forEach((doc) => {
    questions.push({ id: doc.id, ...doc.data() } as MultipleChoiceQuestion | FillInTheBlankQuestion);
  });
  return questions;
};

// Get a single question by ID within a lesson
export const getQuestionById = async (courseId: string, lessonId: string, questionId: string): Promise<(MultipleChoiceQuestion | FillInTheBlankQuestion) | null> => {
  const questionDocRef = doc(db, 'courses', courseId, 'lessons', lessonId, 'questions', questionId);
  const questionDocSnap = await getDoc(questionDocRef);
  if (questionDocSnap.exists()) {
    return { id: questionDocSnap.id, ...questionDocSnap.data() } as MultipleChoiceQuestion | FillInTheBlankQuestion;
  }
  return null;
};

// Add a new question to a lesson
export const addQuestion = async (courseId: string, lessonId: string, questionData: Omit<MultipleChoiceQuestion | FillInTheBlankQuestion, 'id'>) => {
  const questionsCollection = collection(db, 'courses', courseId, 'lessons', lessonId, 'questions');
  await addDoc(questionsCollection, questionData);
};

// Update an existing question in a lesson
export const updateQuestion = async (courseId: string, lessonId: string, questionId: string, questionData: Partial<Omit<MultipleChoiceQuestion | FillInTheBlankQuestion, 'id'>>) => {
  const questionDocRef = doc(db, 'courses', courseId, 'lessons', lessonId, 'questions', questionId);
  await updateDoc(questionDocRef, questionData);
};

// Delete a question from a lesson
export const deleteQuestion = async (courseId: string, lessonId: string, questionId: string) => {
  const questionDocRef = doc(db, 'courses', courseId, 'lessons', lessonId, 'questions', questionId);
  await deleteDoc(questionDocRef);
};

// Get vocabulary words for a specific lesson
export const getVocabularyByLessonId = async (
  courseId: string,
  lessonId: string
): Promise<VocabularyWord[]> => {
  const vocabCollection = collection(db, 'courses', courseId, 'lessons', lessonId, 'vocabulary');
  const q = query(vocabCollection, orderBy('word', 'asc'));
  const vocabSnapshot = await getDocs(q);
  const vocabulary: VocabularyWord[] = [];
  vocabSnapshot.forEach((doc) => {
    vocabulary.push({ id: doc.id, ...doc.data() } as VocabularyWord);
  });
  return vocabulary;
};

// Get a single vocabulary word by ID within a lesson
export const getVocabularyWordById = async (courseId: string, lessonId: string, vocabId: string): Promise<VocabularyWord | null> => {
  const vocabDocRef = doc(db, 'courses', courseId, 'lessons', lessonId, 'vocabulary', vocabId);
  const vocabDocSnap = await getDoc(vocabDocRef);
  if (vocabDocSnap.exists()) {
    return { id: vocabDocSnap.id, ...vocabDocSnap.data() } as VocabularyWord;
  }
  return null;
};

// Add a new vocabulary word to a lesson
export const addVocabularyWord = async (courseId: string, lessonId: string, vocabData: Omit<VocabularyWord, 'id'>) => {
  const vocabCollection = collection(db, 'courses', courseId, 'lessons', lessonId, 'vocabulary');
  await addDoc(vocabCollection, vocabData);
};

// Update an existing vocabulary word in a lesson
export const updateVocabularyWord = async (courseId: string, lessonId: string, vocabId: string, vocabData: Partial<Omit<VocabularyWord, 'id'>>) => {
  const vocabDocRef = doc(db, 'courses', courseId, 'lessons', lessonId, 'vocabulary', vocabId);
  await updateDoc(vocabDocRef, vocabData);
};

// Delete a vocabulary word from a lesson
export const deleteVocabularyWord = async (courseId: string, lessonId: string, vocabId: string) => {
  const vocabDocRef = doc(db, 'courses', courseId, 'lessons', lessonId, 'vocabulary', vocabId);
  await deleteDoc(vocabDocRef);
};

// Mark a lesson as complete for a user
export const markLessonComplete = async (
  userId: string,
  courseId: string,
  lessonId: string,
  score?: number
) => {
  const progressDocRef = doc(db, 'users', userId, 'progress', `${courseId}-${lessonId}`);
  await setDoc(progressDocRef, {
    userId,
    courseId,
    lessonId,
    completedAt: new Date(),
    score: score || null, // Store score if provided
  }, { merge: true });
};

// Get all completed lessons for a user
export const getCompletedLessons = async (userId: string): Promise<UserProgress[]> => {
  const progressCollection = collection(db, 'users', userId, 'progress');
  const progressSnapshot = await getDocs(progressCollection);
  const completedLessons: UserProgress[] = [];
  progressSnapshot.forEach((doc) => {
    const data = doc.data();
    completedLessons.push({
      id: doc.id,
      userId: data.userId || userId,
      courseId: data.courseId || '',
      lessonId: data.lessonId || '',
      completedAt: data.completedAt instanceof Date ? data.completedAt : new Date(data.completedAt?.toDate?.() || data.completedAt),
      score: data.score
    } as UserProgress);
  });
  return completedLessons;
};

// Check if a lesson is completed by a user
export const isLessonCompleted = async (userId: string, courseId: string, lessonId: string): Promise<boolean> => {
  const progressDocRef = doc(db, 'users', userId, 'progress', `${courseId}-${lessonId}`);
  const progressDocSnap = await getDoc(progressDocRef);
  return progressDocSnap.exists();
};
