// src/app/admin/courses/[courseId]/lessons/[lessonId]/vocabulary/edit/[vocabId]/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  getVocabularyWordById,
  updateVocabularyWord,
  getCourseById,
  getLessonById,
} from '../../../../../../../lib/firestoreService';
import { useAuth } from '../../../../../../../components/AuthContext';
import Link from 'next/link';

interface EditVocabularyPageProps {
  params: { courseId: string; lessonId: string; vocabId: string };
}

export default function EditVocabularyPage({ params }: EditVocabularyPageProps) {
  const { courseId, lessonId, vocabId } = params;
  const [word, setWord] = useState('');
  const [phonetic, setPhonetic] = useState('');
  const [definition, setDefinition] = useState('');
  const [partOfSpeech, setPartOfSpeech] = useState('');
  const [exampleSentence, setExampleSentence] = useState('');
  const [audioUrl, setAudioUrl] = useState('');
  const [courseName, setCourseName] = useState('');
  const [lessonTitle, setLessonTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && (!user || user.email !== 'admin@example.com')) {
      alert('Access Denied: Admins only!');
      router.push('/login');
      return;
    }

    async function fetchVocabularyWordAndContext() {
      if (courseId && lessonId && vocabId) {
        const course = await getCourseById(courseId);
        const lesson = await getLessonById(courseId, lessonId);
        if (course) setCourseName(course.name);
        if (lesson) setLessonTitle(lesson.title);

        const vocabWord = await getVocabularyWordById(courseId, lessonId, vocabId);
        if (vocabWord) {
          setWord(vocabWord.word);
          setPhonetic(vocabWord.phonetic);
          setDefinition(vocabWord.definition);
          setPartOfSpeech(vocabWord.partOfSpeech);
          setExampleSentence(vocabWord.exampleSentence);
          setAudioUrl(vocabWord.audioUrl || '');
        } else {
          setError('Vocabulary word not found.');
        }
        setLoading(false);
      }
    }
    if (user?.email === 'admin@example.com') {
      fetchVocabularyWordAndContext();
    } else if (!authLoading) {
      setLoading(false);
    }
  }, [courseId, lessonId, vocabId, user, authLoading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await updateVocabularyWord(courseId, lessonId, vocabId, {
        word, phonetic, definition, partOfSpeech, exampleSentence, audioUrl
      });
      alert('Vocabulary word updated successfully!');
      router.push(`/admin/courses/${courseId}/lessons/${lessonId}/vocabulary`);
    } catch (err: any) {
      setError(err.message);
      console.error("Error updating vocabulary word:", err);
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading || loading || !user || user.email !== 'admin@example.com') {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-xl text-gray-700">Loading vocabulary word details...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">
        Edit Vocabulary Word for "{lessonTitle}" ({courseName})
      </h1>

      <div className="bg-white shadow-md rounded-lg p-6 max-w-2xl mx-auto">
        {error && <p className="text-red-500 text-xs italic mb-4">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="word" className="block text-gray-700 text-sm font-bold mb-2">Word:</label>
            <input
              type="text"
              id="word"
              value={word}
              onChange={(e) => setWord(e.target.value)}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="phonetic" className="block text-gray-700 text-sm font-bold mb-2">Phonetic:</label>
            <input
              type="text"
              id="phonetic"
              value={phonetic}
              onChange={(e) => setPhonetic(e.target.value)}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="definition" className="block text-gray-700 text-sm font-bold mb-2">Definition:</label>
            <textarea
              id="definition"
              value={definition}
              onChange={(e) => setDefinition(e.target.value)}
              rows={3}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              required
            ></textarea>
          </div>
          <div className="mb-4">
            <label htmlFor="partOfSpeech" className="block text-gray-700 text-sm font-bold mb-2">Part of Speech:</label>
            <input
              type="text"
              id="partOfSpeech"
              value={partOfSpeech}
              onChange={(e) => setPartOfSpeech(e.target.value)}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="exampleSentence" className="block text-gray-700 text-sm font-bold mb-2">Example Sentence:</label>
            <textarea
              id="exampleSentence"
              value={exampleSentence}
              onChange={(e) => setExampleSentence(e.target.value)}
              rows={3}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              required
            ></textarea>
          </div>
          <div className="mb-6">
            <label htmlFor="audioUrl" className="block text-gray-700 text-sm font-bold mb-2">Audio URL (Optional):</label>
            <input
              type="text"
              id="audioUrl"
              value={audioUrl}
              onChange={(e) => setAudioUrl(e.target.value)}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            />
          </div>

          {error && <p className="text-red-500 text-xs italic mb-4">{error}</p>}
          <div className="flex items-center justify-between">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50"
              disabled={submitting}
            >
              {submitting ? 'Updating...' : 'Update Vocabulary Word'}
            </button>
            <Link
              href={`/admin/courses/${courseId}/lessons/${lessonId}/vocabulary`}
              className="inline-block align-baseline font-bold text-sm text-blue-600 hover:text-blue-800"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
