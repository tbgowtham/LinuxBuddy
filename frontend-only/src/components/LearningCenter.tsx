import { BookOpen, CheckCircle2, Clock, GraduationCap } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Distro, LearningModule } from '../types';
import { TerminalBlock } from './TerminalBlock';

interface LearningCenterProps {
  modules: LearningModule[];
  activeDistro: Distro;
}

const PROGRESS_STORAGE_KEY = 'linux_buddy_learning_done';

export function LearningCenter({ modules, activeDistro }: LearningCenterProps) {
  const [activeId, setActiveId] = useState(modules[0]?.id || 'filesystem');
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // ignore storage errors
    }
  }, [completedIds]);

  const current = modules.find((m) => m.id === activeId) || modules[0];

  const handleSelectModule = (id: string) => {
    setActiveId(id);
    setSelectedOption(null);
  };

  const handleAnswer = (idx: number) => {
    setSelectedOption(idx);
    if (idx === current.quiz.answerIndex && !completedIds.includes(current.id)) {
      setCompletedIds((prev) => [...prev, current.id]);
    }
  };

  const progressPct = modules.length ? Math.round((completedIds.length / modules.length) * 100) : 0;

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header + Progress */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>Centralized Linux Learning Platform</span>
            </div>
            <h1 className="mt-2 text-2xl font-extrabold text-neutral-950 dark:text-white">
              Linux Learning Center
            </h1>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Hands-on terminal cheat sheets and quick knowledge checks adapted to {activeDistro.name}.
            </p>
          </div>

          <div className="w-full sm:w-64 rounded-xl border border-neutral-200 bg-neutral-50 p-3.5 dark:border-neutral-800 dark:bg-neutral-950">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-neutral-600 dark:text-neutral-400">Track Progress</span>
              <span className="text-emerald-700 dark:text-emerald-400">
                {completedIds.length}/{modules.length} ({progressPct}%)
              </span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Track selector + Active lesson */}
      <div className="grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
        <div className="space-y-2">
          {modules.map((mod) => {
            const isActive = mod.id === current.id;
            const isDone = completedIds.includes(mod.id);
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => handleSelectModule(mod.id)}
                className={`w-full rounded-xl border p-4 text-left transition cursor-pointer ${
                  isActive
                    ? 'border-neutral-950 bg-neutral-950 text-white dark:border-emerald-600 dark:bg-emerald-600'
                    : 'border-neutral-200 bg-white text-neutral-900 hover:border-emerald-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider ${
                      isActive ? 'text-emerald-400 dark:text-emerald-100' : 'text-emerald-700 dark:text-emerald-400'
                    }`}
                  >
                    {mod.level}
                  </span>
                  {isDone && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                </div>
                <h2 className="mt-1 text-sm font-bold">{mod.title}</h2>
                <div className={`mt-1.5 flex items-center gap-1 text-xs ${isActive ? 'text-neutral-300' : 'text-neutral-500'}`}>
                  <Clock className="h-3.5 w-3.5" />
                  <span>{mod.duration}</span>
                </div>
              </button>
            );
          })}
        </div>

        {current && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-emerald-600" />
                  <h2 className="text-xl font-extrabold text-neutral-950 dark:text-white">{current.title}</h2>
                </div>
                <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  {current.level} • {current.duration}
                </span>
              </div>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{current.summary}</p>

              <div className="mt-6 space-y-4">
                {current.lessons.map((lesson, idx) => {
                  const cmd = lesson.cmd
                    .replace('{upgradeCmd}', activeDistro.upgradeCmd)
                    .replace('{searchCmd}', activeDistro.searchCmd);
                  return (
                    <div
                      key={idx}
                      className="rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-950"
                    >
                      <TerminalBlock code={cmd} label={`example ${idx + 1}`} compact />
                      <p className="mt-2.5 text-sm text-neutral-700 dark:text-neutral-300">{lesson.explain}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Interactive Quick Quiz */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
              <h3 className="text-base font-bold text-neutral-950 dark:text-white">Quick Knowledge Check</h3>
              <p className="mt-1 text-sm text-neutral-700 dark:text-neutral-300">{current.quiz.question}</p>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {current.quiz.options.map((opt, idx) => {
                  const isPicked = selectedOption === idx;
                  const isCorrect = idx === current.quiz.answerIndex;
                  let style =
                    'border-neutral-200 bg-white text-neutral-900 hover:border-emerald-600 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-200';
                  if (selectedOption !== null) {
                    if (isCorrect) {
                      style = 'border-emerald-600 bg-emerald-600 text-white';
                    } else if (isPicked) {
                      style = 'border-red-500 bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-300';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleAnswer(idx)}
                      className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition cursor-pointer ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {selectedOption !== null && (
                <p className="mt-3 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {selectedOption === current.quiz.answerIndex
                    ? 'Correct! Module marked complete.'
                    : 'Not quite — try the highlighted green answer to lock in this concept!'}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

