import { useState, useEffect, useCallback } from "react";

interface ChapterProgress {
  total: number;
  correct: number;
  completionPercent: number;
  isCompleted: boolean;
  updatedAt: string;
}

interface ProgressData {
  [topicId: string]: {
    [chapterId: number]: ChapterProgress;
  };
}

const STORAGE_KEY = "kidsGoGerman_progress";

function loadProgress(): ProgressData {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.warn("Failed to load progress from localStorage:", e);
  }
  return {};
}

function saveProgress(data: ProgressData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn("Failed to save progress to localStorage:", e);
  }
}

export function useChapterProgress() {
  const [progress, setProgress] = useState<ProgressData>(() => loadProgress());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const recordCompletion = useCallback((
    topicId: string,
    chapterId: number,
    total: number,
    correct: number
  ) => {
    const completionPercent = Math.round((correct / total) * 100);
    const isCompleted = true;

    setProgress(prev => ({
      ...prev,
      [topicId]: {
        ...(prev[topicId] ?? {}),
        [chapterId]: {
          total,
          correct,
          completionPercent,
          isCompleted,
          updatedAt: new Date().toISOString(),
        },
      },
    }));
  }, []);

  const getChapterProgress = useCallback((
    topicId: string,
    chapterId: number
  ): ChapterProgress | null => {
    return progress[topicId]?.[chapterId] || null;
  }, [progress]);

  const getTopicProgress = useCallback((topicId: string): Record<number, ChapterProgress> => {
    return progress[topicId] || {};
  }, [progress]);

  const resetProgress = useCallback(() => {
    setProgress({});
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return {
    progress,
    recordCompletion,
    getChapterProgress,
    getTopicProgress,
    resetProgress,
  };
}

export type { ChapterProgress, ProgressData };
