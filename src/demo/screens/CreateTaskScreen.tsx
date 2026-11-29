import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ChevronsUpDown,
  Clock,
  FolderKanban,
  ListChecks,
  Mic,
  Tag,
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { formatRelativeDue } from '../../utils/dates';
import {
  IndustryConfig,
  RuntimeTask,
  TaskPriority,
  TaskTypeMode,
} from '../demoTypes';

interface CreateTaskScreenProps {
  industry: IndustryConfig;
  initialDraft?: { title?: string; categoryId?: string; groupId?: string };
  onCreateTask: (task: RuntimeTask) => void;
  onShowToast: (msg: string) => void;
}

export const CreateTaskScreen: React.FC<CreateTaskScreenProps> = React.memo(({
  industry,
  initialDraft,
  onCreateTask,
  onShowToast,
}) => {
  const { lang, pick } = useLanguage();
  const branches = industry.filters.groups.filter((g) => g.id !== 'all');

  const [taskType, setTaskType] = useState<TaskTypeMode>('task');
  const [title, setTitle] = useState(initialDraft?.title || '');
  const [groupId, setGroupId] = useState(initialDraft?.groupId || branches[0]?.id || 'all');
  const [assigneeId, setAssigneeId] = useState(industry.team[0]?.id || '');
  const [dueOffsetDays, setDueOffsetDays] = useState<number>(1);
  const [timeSlot, setTimeSlot] = useState<string>('11:00 AM');
  const [categoryId, setCategoryId] = useState(
    initialDraft?.categoryId || industry.categories[0]?.id || ''
  );
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');

  const dueOptions = [0, 1, 3, 5];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalTitle = title.trim();
    if (!finalTitle) {
      setError(pick('يرجى كتابة عنوان المهمة', 'Please enter a task title'));
      return;
    }

    const branchObj = branches.find((b) => b.id === groupId) || branches[0];
    const catObj = industry.categories.find((c) => c.id === categoryId) || industry.categories[0];

    const newTask: RuntimeTask = {
      id: `task-${Date.now()}`,
      title: { ar: finalTitle, en: finalTitle },
      description: {
        ar: details.trim() || `مهمة في ${branchObj?.label.ar || industry.workspace.name.ar}`,
        en: details.trim() || `Task in ${branchObj?.label.en || industry.workspace.name.en}`,
      },
      groupId,
      categoryId,
      refCode: `${catObj?.prefix || 'OP'}-${Math.floor(400 + Math.random() * 500)}`,
      unitOrItemCode: `${catObj?.defaultUnitCode || 'OP-01'} · ${timeSlot}`,
      entityLabel: { ar: industry.name.ar, en: industry.name.en },
      locationLabel: branchObj
        ? branchObj.label
        : { ar: industry.workspace.name.ar, en: industry.workspace.name.en },
      assigneeId: assigneeId || industry.team[0].id,
      assignedById: industry.team[0].id,
      priority,
      status: 'pending',
      dueOffsetDays,
      createdOffsetDays: 0,
      taskType,
      steps: [
        {
          id: `step-${Date.now()}-1`,
          label: { ar: 'مراجعة المتطلبات والبيانات', en: 'Verify requirements' },
          done: false,
        },
        {
          id: `step-${Date.now()}-2`,
          label: { ar: 'التنفيذ وإرفاق التأكيد', en: 'Execute & confirm' },
          done: false,
        },
      ],
      attachments: [],
      comments: [],
      remindersCount: 1,
      progress: 0,
      hasReminder: true,
      hasAlarm: priority === 'high',
      notes: [],
    };

    onCreateTask(newTask);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative flex-1 min-h-0 flex flex-col overflow-hidden bg-[var(--phone-bg)] text-start"
    >
      {/* Scrollable Form Fields */}
      <div className="flex-1 min-h-0 overflow-y-auto touch-scroll no-scrollbar px-3.5 py-3 space-y-3">
        {/* 3-Mode Type Selector */}
        <div className="grid grid-cols-3 gap-2">
          {(
            [
              {
                id: 'task' as const,
                icon: CheckCircle2,
                title: pick('مهمة', 'Task'),
                sub: pick('عمل للتنفيذ', 'Action item'),
              },
              {
                id: 'appointment' as const,
                icon: Calendar,
                title: pick('موعد', 'Appointment'),
                sub: pick('موقع أو لقاء', 'Scheduled'),
              },
              {
                id: 'todo' as const,
                icon: ListChecks,
                title: pick('قائمة', 'To-do'),
                sub: pick('بند تحقق', 'Checklist'),
              },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = taskType === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTaskType(item.id)}
                className={`min-h-[68px] rounded-2xl p-2 border text-center transition cursor-pointer flex flex-col items-center justify-center gap-1 ${
                  active
                    ? 'bg-[var(--phone-accent-soft)] border-[var(--phone-accent)]'
                    : 'bg-[var(--phone-surface)] border-[var(--phone-border)] text-slate-500'
                }`}
              >
                <Icon
                  className={`size-4.5 ${
                    active ? 'text-[var(--phone-accent)]' : 'text-slate-400'
                  }`}
                />
                <span
                  className={`text-[12px] font-bold leading-tight ${
                    active ? 'text-[var(--phone-accent)]' : 'text-slate-900'
                  }`}
                >
                  {item.title}
                </span>
                <span className="text-[12px] text-slate-500 leading-tight truncate max-w-full">
                  {item.sub}
                </span>
              </button>
            );
          })}
        </div>

        {/* Title * Card */}
        <div className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3.5 space-y-1.5 shadow-2xs">
          <label className="block text-[12px] font-semibold text-slate-700">
            {pick('العنوان', 'Title')} <span className="text-rose-600">*</span>
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError('');
            }}
            placeholder={pick('مثال: اجتماع متابعة الفريق', 'e.g. Team meeting')}
            className="w-full min-h-[40px] bg-slate-50 rounded-xl border border-slate-200 px-3 py-2 text-[14px] font-medium text-slate-900 placeholder:text-slate-400 focus:border-[var(--phone-accent)] focus:outline-none"
          />
          {error && <p className="text-[12px] text-rose-600 font-semibold">{error}</p>}
        </div>

        {/* Where Card */}
        <div className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3.5 space-y-2.5 shadow-2xs">
          <span className="flex items-center gap-1.5 text-[12px] font-semibold text-slate-700">
            <FolderKanban className="size-4 text-slate-500" />
            {pick('المكان والمسؤول', 'Where')}
          </span>

          <div className="space-y-2">
            <div className="relative min-h-[44px] rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 flex items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <select
                  value={groupId}
                  onChange={(e) => setGroupId(e.target.value)}
                  aria-label={pick('الفرع أو القسم', 'Workspace branch')}
                  className="w-full bg-transparent text-[13px] font-bold text-slate-900 focus:outline-none appearance-none cursor-pointer"
                >
                  {branches.map((b) => (
                    <option key={b.id} value={b.id}>
                      {pick(b.label.ar, b.label.en)}
                    </option>
                  ))}
                </select>
                <span className="block text-[12px] text-slate-500">
                  {pick('مهمة مساحة العمل', 'Workspace task')}
                </span>
              </div>
              <ChevronsUpDown className="size-4 text-slate-400 shrink-0 pointer-events-none" />
            </div>

            <div className="relative min-h-[44px] rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 flex items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <select
                  value={assigneeId}
                  onChange={(e) => setAssigneeId(e.target.value)}
                  aria-label={pick('المسؤول عن المهمة', 'Assigned to')}
                  className="w-full bg-transparent text-[13px] font-bold text-slate-900 focus:outline-none appearance-none cursor-pointer"
                >
                  {industry.team.map((m) => (
                    <option key={m.id} value={m.id}>
                      {pick(m.name.ar, m.name.en)}
                    </option>
                  ))}
                </select>
                <span className="block text-[12px] text-slate-500">
                  {pick('مُسندة إلى', 'Assigned to')}
                </span>
              </div>
              <ChevronsUpDown className="size-4 text-slate-400 shrink-0 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Date & Time Card */}
        <div className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3.5 space-y-2.5 shadow-2xs">
          <span className="flex items-center gap-1.5 text-[12px] font-semibold text-slate-700">
            <Calendar className="size-4 text-slate-500" />
            {pick('التاريخ والوقت', 'Date & time')}
          </span>

          <div className="grid grid-cols-2 gap-2">
            <div className="min-h-[42px] flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-200 px-2.5 py-2">
              <Calendar className="size-4 text-slate-400 shrink-0" />
              <select
                value={dueOffsetDays}
                onChange={(e) => setDueOffsetDays(Number(e.target.value))}
                aria-label={pick('اختر اليوم', 'Pick a day')}
                className="w-full min-w-0 bg-transparent text-[12px] font-semibold text-slate-800 focus:outline-none"
              >
                {dueOptions.map((offset) => (
                  <option key={offset} value={offset}>
                    {formatRelativeDue(offset, lang).short}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-h-[42px] flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-200 px-2.5 py-2">
              <Clock className="size-4 text-slate-400 shrink-0" />
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                aria-label={pick('اختر الوقت', 'Pick a time')}
                className="w-full min-w-0 bg-transparent text-[12px] font-semibold text-slate-800 focus:outline-none"
              >
                <option value="09:30 AM">09:30 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="02:00 PM">02:00 PM</option>
                <option value="05:00 PM">05:00 PM</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Chips */}
        <div className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3.5 space-y-2.5 shadow-2xs">
          <span className="flex items-center gap-1.5 text-[12px] font-semibold text-slate-700">
            <Tag className="size-4 text-slate-500" />
            {pick('التصنيف', 'Category')}
          </span>
          <div className="flex flex-wrap gap-2">
            {industry.categories.map((cat) => {
              const active = categoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryId(cat.id)}
                  className={`min-h-[40px] rounded-xl px-3 py-1.5 text-[12px] font-semibold border transition cursor-pointer ${
                    active
                      ? 'bg-[var(--phone-accent-soft)] border-[var(--phone-accent)] text-[var(--phone-accent)] font-bold'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {pick(cat.label.ar, cat.label.en)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Priority Card */}
        <div className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3.5 space-y-2.5 shadow-2xs">
          <span className="block text-[12px] font-semibold text-slate-700">
            {pick('الأولوية', 'Priority')}
          </span>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'low' as const, label: pick('عادي', 'Low'), dot: '#0d9488' },
                { id: 'medium' as const, label: pick('متوسط', 'Medium'), dot: '#d97706' },
                { id: 'high' as const, label: pick('عاجل', 'High'), dot: '#e11d48' },
              ] as const
            ).map((p) => {
              const active = priority === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPriority(p.id)}
                  className={`min-h-[40px] rounded-xl py-2 px-2 border text-[12px] font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                    active
                      ? 'bg-slate-900 border-slate-900 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <span className="size-2 rounded-full" style={{ backgroundColor: p.dot }} />
                  <span>{p.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Details Card */}
        <div className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3.5 space-y-1.5 shadow-2xs">
          <label className="block text-[12px] font-semibold text-slate-700">
            {pick('التفاصيل', 'Details')}
          </label>
          <textarea
            rows={2}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder={pick('أي تفاصيل مفيدة (اختياري)', 'Anything useful (optional)')}
            className="w-full rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-[13px] text-slate-900 placeholder:text-slate-400 focus:border-[var(--phone-accent)] focus:outline-none"
          />
        </div>
      </div>

      {/* Pinned Footer with Primary Save/Add Button + Voice Input */}
      <div className="shrink-0 bg-[var(--phone-surface)] border-t border-[var(--phone-border)] px-3.5 py-2.5 flex items-center gap-2">
        <button
          type="submit"
          className="flex-1 min-h-[44px] rounded-xl bg-[var(--phone-accent)] text-white text-[14px] font-bold flex items-center justify-center gap-2 shadow-xs cursor-pointer"
        >
          <CheckCircle2 className="size-4.5" />
          <span>{pick('إضافة المهمة', 'Add task')}</span>
        </button>

        <button
          type="button"
          onClick={() =>
            onShowToast(pick('الإدخال الصوتي متاح في تطبيق الجوال', 'Voice input ready in mobile app'))
          }
          aria-label={pick('إملاء صوتي', 'Voice input')}
          className="size-11 rounded-xl bg-[var(--phone-accent-soft)] border border-[var(--phone-accent-border)] text-[var(--phone-accent)] flex items-center justify-center shrink-0 cursor-pointer"
        >
          <Mic className="size-5" />
        </button>
      </div>
    </form>
  );
});

export default CreateTaskScreen;
