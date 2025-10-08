// src/app/courses/[courseId]/lessons/[lessonId]/page.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { auth } from "@/lib/firebase";
import {
  getLessonById,
  getQuestionsByLessonId,
  getVocabularyByLessonId,
  MultipleChoiceQuestion,
  FillInTheBlankQuestion,
  VocabularyWord,
  markLessonComplete,
  isLessonCompleted,
} from "@/lib/firestoreService";
import MultipleChoiceQuestionComponent from "@/components/MultipleChoiceQuestion";
import FillInTheBlankQuestionComponent from "@/components/FillInTheBlankQuestion";
import { useAuth } from "@/components/AuthContext"; // Assuming you have an AuthContext for user data

interface LessonDetailsPageProps {
  params: { courseId: string; lessonId: string };
}

export default function LessonPage() {
  const params = useParams();
  const courseId = params.courseId as string;
  const lessonId = params.lessonId as string;
  const { user } = useAuth(); // Get user from AuthContext

  const [lesson, setLesson] = useState<any>(null);
  const [questions, setQuestions] = useState<
    (MultipleChoiceQuestion | FillInTheBlankQuestion)[]
  >([]);
  const [vocabulary, setVocabulary] = useState<VocabularyWord[]>([]);
  const [loading, setLoading] = useState(true);
  const [score, setScore] = useState(0);
  const [questionsAttempted, setQuestionsAttempted] = useState(0);
  const [isLessonFinished, setIsLessonFinished] = useState(false);
  const [lessonAlreadyCompleted, setLessonAlreadyCompleted] = useState(false);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const fetchedLesson = await getLessonById(courseId, lessonId);
      setLesson(fetchedLesson);

      const fetchedQuestions = await getQuestionsByLessonId(courseId, lessonId);
      setQuestions(fetchedQuestions);

      const fetchedVocabulary = await getVocabularyByLessonId(
        courseId,
        lessonId
      );
      setVocabulary(fetchedVocabulary);

      if (user?.uid) {
        const completed = await isLessonCompleted(user.uid, courseId, lessonId);
        setLessonAlreadyCompleted(completed);
      }

      setLoading(false);
    }
    fetchData();
  }, [courseId, lessonId, user]);

  const handleAnswer = (isCorrect: boolean) => {
    setQuestionsAttempted((prev) => prev + 1);
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
  };

  useEffect(() => {
    if (questions.length > 0 && questionsAttempted === questions.length) {
      setIsLessonFinished(true);
    }
  }, [questionsAttempted, questions.length]);

  const handleMarkComplete = async () => {
    if (user?.uid) {
      await markLessonComplete(user.uid, courseId, lessonId, score);
      setLessonAlreadyCompleted(true);
      alert("Lesson marked as complete!");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-xl text-gray-700">Loading lesson content...</p>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-xl text-red-600">Lesson not found.</p>
      </div>
    );
  }

  // To ensure AuthContext is available, create a simple one if not already present.
  // This is a temporary measure and should be replaced with a proper context in the root layout.
  function useAuth() {
    const [user, setUser] = useState<any>(null);
    useEffect(() => {
      // Replace with actual Firebase auth listener from src/lib/firebase.ts
      const unsubscribe = auth.onAuthStateChanged((currentUser) => {
        setUser(currentUser);
      });
      return () => unsubscribe();
    }, []);
    return { user };
  }

  return (
    <div className="container mx-auto p-4 bg-white shadow-lg rounded-lg my-8">
      <h1 className="text-4xl font-bold mb-6 text-center text-gray-800">
        {lesson.title}
      </h1>

      {lesson.imageUrl && (
        <div className="mb-6 flex justify-center">
          <img
            src={lesson.imageUrl}
            alt={lesson.title}
            className="w-full max-w-3xl h-72 object-cover rounded-lg shadow-md"
          />
        </div>
      )}

      {lesson.audioUrl && (
        <div className="mb-6 flex justify-center">
          <audio controls className="w-full max-w-xl">
            <source src={lesson.audioUrl} type="audio/mpeg" />
            Your browser does not support the audio element.
          </audio>
        </div>
      )}

      <div className="prose lg:prose-xl mx-auto text-gray-700 leading-relaxed mb-10">
        <p>{lesson.content}</p>
      </div>

      {vocabulary.length > 0 && (
        <div className="mt-10 p-6 bg-purple-50 rounded-lg border border-purple-200 mb-10">
          <h2 className="text-2xl font-bold mb-4 text-purple-800">
            Vocabulary
          </h2>
          <ul className="list-disc list-inside space-y-2">
            {vocabulary.map((vocabWord) => (
              <li key={vocabWord.id} className="text-gray-700">
                <span className="font-semibold">{vocabWord.word}</span> (
                {vocabWord.phonetic}) - {vocabWord.partOfSpeech}:{" "}
                {vocabWord.definition} <br />
                <span className="text-sm italic">
                  Example: {vocabWord.exampleSentence}
                </span>
                {vocabWord.audioUrl && (
                  <audio controls className="inline-block ml-2 w-48">
                    <source src={vocabWord.audioUrl} type="audio/mpeg" />
                    Your browser does not support the audio element.
                  </audio>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {questions.length > 0 && (
        <div className="mt-10 p-6 bg-blue-50 rounded-lg border border-blue-200">
          <h2 className="text-2xl font-bold mb-6 text-blue-800">
            Practice Questions
          </h2>
          <div className="mb-4 text-lg font-medium text-gray-700">
            Score: {score} / {questions.length} (Attempted: {questionsAttempted}
            )
          </div>
          {questions.map((question, index) => (
            <div key={question.id} className="mb-8">
              {question.type === "multiple-choice" ? (
                <MultipleChoiceQuestionComponent
                  question={question as MultipleChoiceQuestion}
                  onAnswer={handleAnswer}
                />
              ) : (
                <FillInTheBlankQuestionComponent
                  question={question as FillInTheBlankQuestion}
                  onAnswer={handleAnswer}
                />
              )}
            </div>
          ))}

          {isLessonFinished && !lessonAlreadyCompleted && (
            <div className="mt-8 text-center">
              <button
                onClick={handleMarkComplete}
                className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-300 text-lg font-semibold"
              >
                Mark Lesson as Complete
              </button>
            </div>
          )}
          {lessonAlreadyCompleted && (
            <div className="mt-8 text-center">
              <p className="text-green-600 font-semibold text-lg">
                Lesson already completed!
              </p>
            </div>
          )}
        </div>
      )}

      <div className="mt-10 p-6 bg-gray-50 rounded-lg border border-gray-200 text-center">
        <Link
          href={`/courses/${courseId}`}
          className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-300 text-lg font-semibold"
        >
          Back to Course: {lesson.title}
        </Link>
      </div>
    </div>
  );
}
