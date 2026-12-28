import { useCallback, useEffect, useState } from 'react';
import type { LabId, UserProgress } from '../types/chemistry';

const STORAGE_KEY = 'khtn-chemlab-progress-v1';

const DEFAULT_PROGRESS: UserProgress = {
  completedLessons: [],
  visitedLabs: [],
  quizBestScores: {},
};

function loadProgress(): UserProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      visitedLabs: Array.isArray(parsed.visitedLabs) ? parsed.visitedLabs : [],
      quizBestScores: parsed.quizBestScores && typeof parsed.quizBestScores === 'object' ? parsed.quizBestScores : {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const toggleLessonComplete = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      const completedLessons = exists
        ? prev.completedLessons.filter((id) => id !== lessonId)
        : [...prev.completedLessons, lessonId];
      return { ...prev, completedLessons };
    });
  }, []);

  const markLabVisited = useCallback((labId: LabId) => {
    setProgress((prev) => {
      if (prev.visitedLabs.includes(labId)) return prev;
      return { ...prev, visitedLabs: [...prev.visitedLabs, labId] };
    });
  }, []);

  const recordQuizScore = useCallback((quizKey: string, score: number, total: number) => {
    setProgress((prev) => {
      const existing = prev.quizBestScores[quizKey];
      if (existing && existing.score >= score && existing.total === total) {
        return prev;
      }
      return {
        ...prev,
        quizBestScores: {
          ...prev.quizBestScores,
          [quizKey]: { score, total },
        },
      };
    });
  }, []);

  return {
    progress,
    toggleLessonComplete,
    markLabVisited,
    recordQuizScore,
  };
}
