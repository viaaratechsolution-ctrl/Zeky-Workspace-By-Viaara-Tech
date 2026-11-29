import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  ClipboardCheck,
  FileCheck,
  Send,
} from 'lucide-react';
import { AnimatedNumber } from '../../components/AnimatedNumber';
import { useLanguage } from '../../i18n/LanguageContext';
import { formatRelativeDue } from '../../utils/dates';
import { DemoScreenId, IndustryConfig, RuntimeTask } from '../demoTypes';

interface MyTaskScreenProps {
  industry: IndustryConfig;
  tasks: RuntimeTask[];
  activeTask: RuntimeTask;
  onSelectTask: (taskId: string) => void;
  onToggleStep: (taskId: string, stepId: string) => void;
  onAddNote: (taskId: string, note: string) => void;
  onCompleteTask: (taskId: string) => void;
  onNavigate: (screen: DemoScreenId) => void;
}

export const MyTaskScreen: React.FC<MyTaskScreenProps> = React.memo(({
  tasks,
  activeTask,
  onSelectTask,
  onToggleStep,
  onAddNote,
  onCompleteTask,
  onNavigate,
}) => {
  const { lang, isRtl, pick } = useLanguage();
  const [noteInput, setNoteInput] = useState('');

  const due = formatRelativeDue(activeTask.dueOffsetDays, lang);
  const doneSteps = activeTask.steps.filter((s) => s.done).length;

  const handleSubmitNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = noteInput.trim();
    if (!trimmed) return;
    onAddNote(activeTask.id, trimmed);
    setNoteInput('');
  };

  return (
    <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden bg-[var(--phone-bg)] text-start">
      {/* Pinned Task Switcher Chips */}
      <div className="shrink-0 bg-[var(--phone-surface)] border-b border-[var(--phone-border)] px-3.5 py-2">
        <div className="flex items-center gap-1.5 overflow-x-auto touch-scroll-x no-scrollbar">
          {tasks.slice(0, 5).map((t) => {
            const isSelected = t.id === activeTask.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectTask(t.id)}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-xl px-3 py-1.5 text-[12px] font-bold border transition cursor-pointer tabular-nums ${
                  isSelected
                    ? 'bg-[var(--phone-accent-soft)] border-[var(--phone-accent)] text-[var(--phone-accent)]'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {t.refCode} · {t.progress}%
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable Execution Content */}
      <div className="flex-1 min-h-0 overflow-y-auto touch-scroll no-scrollbar px-3.5 py-3 space-y-3">
        {/* Active Task Execution Card */}
        <section className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3.5 space-y-2.5 shadow-2xs">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[var(--phone-accent)]">
              <ClipboardCheck className="size-4" />
              {pick('تنفيذ المهمة المسندة', 'Assigned Task Execution')}
            </span>
            <span className="text-[12px] text-slate-500 tabular-nums">{due.short}</span>
          </div>

          <h4 className="text-[16px] font-extrabold text-slate-900 leading-snug">
            {pick(activeTask.title.ar, activeTask.title.en)}
          </h4>
          <p className="text-[12px] text-slate-500">
            {pick(activeTask.locationLabel.ar, activeTask.locationLabel.en)} ·{' '}
            {activeTask.unitOrItemCode}
          </p>

          <div className="pt-1 space-y-1.5">
            <div className="flex items-center justify-between text-[12px]">
              <span className="text-slate-700 font-semibold">
                {pick(
                  `تم إنجاز ${doneSteps} من ${activeTask.steps.length} خطوات`,
                  `${doneSteps} of ${activeTask.steps.length} steps done`
                )}
              </span>
              <span className="font-extrabold tabular-nums text-[var(--phone-accent)]">
                <AnimatedNumber value={activeTask.progress} suffix="%" durationMs={320} />
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-[var(--phone-accent)] transition-all duration-300 ease-out"
                style={{ width: `${activeTask.progress}%` }}
              />
            </div>
          </div>
        </section>

        {/* Checklist Steps */}
        <section className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3.5 space-y-2 shadow-2xs">
          <h5 className="text-[13px] font-bold text-slate-900">
            {pick('خطوات قائمة المراجعة', 'Checklist Steps')}
          </h5>
          <div className="space-y-2">
            {activeTask.steps.map((step) => (
              <button
                key={step.id}
                type="button"
                onClick={() => onToggleStep(activeTask.id, step.id)}
                className="w-full min-h-[44px] text-start rounded-xl px-3 py-2.5 bg-slate-50 border border-slate-200 hover:border-[var(--phone-accent)] flex items-center gap-2.5 transition cursor-pointer"
              >
                {step.done ? (
                  <CheckCircle2 className="size-4.5 shrink-0 text-[var(--phone-accent)] check-pop" />
                ) : (
                  <Circle className="size-4.5 shrink-0 text-slate-400" />
                )}
                <span
                  className={`text-[12px] leading-snug ${
                    step.done ? 'line-through text-slate-400' : 'text-slate-800 font-semibold'
                  }`}
                >
                  {pick(step.label.ar, step.label.en)}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Field Notes */}
        <section className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3.5 space-y-2.5 shadow-2xs">
          <span className="flex items-center gap-1.5 text-[13px] font-bold text-slate-900">
            <FileCheck className="size-4 text-[var(--phone-accent)]" />
            {pick('ملاحظة ميدانية', 'Execution Note')}
          </span>

          {activeTask.notes.slice(-2).map((n) => (
            <div key={n.id} className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-[12px]">
              <p className="text-slate-700">{pick(n.text.ar, n.text.en)}</p>
            </div>
          ))}

          <form onSubmit={handleSubmitNote} className="flex items-center gap-2">
            <input
              type="text"
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder={pick('أضف ملاحظة التنفيذ...', 'Add execution note...')}
              className="flex-1 min-w-0 min-h-[40px] rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-[12px] text-slate-900 placeholder:text-slate-400 focus:border-[var(--phone-accent)] focus:outline-none"
            />
            <button
              type="submit"
              aria-label={pick('حفظ الملاحظة', 'Save note')}
              className="size-10 rounded-xl bg-[var(--phone-accent)] text-white flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Send className={`size-4 ${isRtl ? '-scale-x-100' : ''}`} />
            </button>
          </form>
        </section>
      </div>

      {/* Pinned Action Footer above Bottom Nav */}
      <div className="shrink-0 bg-[var(--phone-surface)] border-t border-[var(--phone-border)] px-3.5 py-2.5 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onCompleteTask(activeTask.id)}
          className="min-h-[44px] rounded-xl bg-[var(--phone-accent)] text-white px-3 text-[13px] font-bold cursor-pointer"
        >
          {activeTask.status === 'completed'
            ? pick('✓ مكتملة', '✓ Completed')
            : pick('إتمام المهمة', 'Complete Task')}
        </button>

        <button
          type="button"
          onClick={() => onNavigate('performance')}
          className="min-h-[44px] rounded-xl bg-slate-100 border border-slate-200 text-slate-800 hover:bg-slate-200/70 px-3 text-[13px] font-bold cursor-pointer"
        >
          {pick('التقارير', 'Reports')}
        </button>
      </div>
    </div>
  );
});

export default MyTaskScreen;
