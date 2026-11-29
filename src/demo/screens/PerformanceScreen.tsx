import React, { useMemo, useState } from 'react';
import {
  FileText,
  Gauge,
  Users,
} from 'lucide-react';
import { AnimatedNumber } from '../../components/AnimatedNumber';
import { useLanguage } from '../../i18n/LanguageContext';
import {
  DemoScreenId,
  IndustryConfig,
  PerformancePeriod,
  RuntimeTask,
} from '../demoTypes';
import { filterTasksByPeriod } from '../demoUtils';

interface PerformanceScreenProps {
  industry: IndustryConfig;
  tasks: RuntimeTask[];
  onNavigate: (screen: DemoScreenId) => void;
  onShowToast: (msg: string) => void;
}

export const PerformanceScreen: React.FC<PerformanceScreenProps> = React.memo(({
  industry,
  tasks,
  onShowToast,
}) => {
  const { pick } = useLanguage();
  const [period, setPeriod] = useState<PerformancePeriod>('all');

  const periodTasks = useMemo(
    () => filterTasksByPeriod(tasks, period),
    [tasks, period]
  );

  const totalSteps = periodTasks.reduce((sum, t) => sum + t.steps.length, 0);
  const completedSteps = periodTasks.reduce(
    (sum, t) => sum + t.steps.filter((s) => s.done).length,
    0
  );

  const doneCount = periodTasks.filter((t) => t.status === 'completed').length;
  const openCount = periodTasks.filter((t) => t.status !== 'completed').length;
  const overdueCount = periodTasks.filter(
    (t) => t.status === 'overdue' || (t.status !== 'completed' && t.dueOffsetDays < 0)
  ).length;

  const completionPct =
    periodTasks.length > 0
      ? Math.round(
          periodTasks.reduce(
            (acc, t) => acc + (t.status === 'completed' ? 100 : t.progress),
            0
          ) / periodTasks.length
        )
      : 0;

  const stepRatio = totalSteps > 0 ? completedSteps / totalSteps : 0;
  const teamIq =
    periodTasks.length === 0
      ? 20
      : Math.max(
          20,
          Math.min(
            99,
            Math.round(completionPct * 0.55 + stepRatio * 45 - overdueCount * 4)
          )
        );

  const iqRadius = 28;
  const iqCirc = 2 * Math.PI * iqRadius;
  const iqOffset = iqCirc - (teamIq / 100) * iqCirc;

  const periods: { id: PerformancePeriod; label: string }[] = [
    { id: 'all', label: pick('الكل', 'All Time') },
    { id: 'today', label: pick('اليوم', 'Today') },
    { id: 'week', label: pick('هذا الأسبوع', 'This Week') },
    { id: 'month', label: pick('هذا الشهر', 'This Month') },
  ];

  return (
    <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden bg-[var(--phone-bg)] text-start">
      {/* Pinned Period Filter Chips */}
      <div className="shrink-0 bg-[var(--phone-surface)] border-b border-[var(--phone-border)] px-3.5 py-2">
        <div className="flex items-center gap-1.5 overflow-x-auto touch-scroll-x no-scrollbar">
          {periods.map((p) => {
            const active = period === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setPeriod(p.id)}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-xl px-3.5 py-1.5 text-[12px] font-bold border transition cursor-pointer ${
                  active
                    ? 'bg-[var(--phone-accent-soft)] border-[var(--phone-accent)] text-[var(--phone-accent)]'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable Analytics Content */}
      <div className="flex-1 min-h-0 overflow-y-auto touch-scroll no-scrollbar px-3.5 py-3 space-y-3.5">
        {/* Team IQ Score Card */}
        <section className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3.5 flex items-center gap-3.5 shadow-2xs">
          <div className="relative size-18 shrink-0 flex items-center justify-center">
            <svg className="size-18 -rotate-90" viewBox="0 0 72 72">
              <circle
                cx="36"
                cy="36"
                r={iqRadius}
                stroke="#e2e8f0"
                strokeWidth="6"
                fill="none"
              />
              <circle
                cx="36"
                cy="36"
                r={iqRadius}
                stroke={teamIq >= 60 ? '#0d9488' : '#e11d48'}
                strokeWidth="6"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={iqCirc}
                strokeDashoffset={iqOffset}
                className="transition-all duration-500"
              />
            </svg>
            <div className="absolute text-center leading-none">
              <span
                className={`block text-[17px] font-extrabold tabular-nums ${
                  teamIq >= 60 ? 'text-[var(--phone-accent)]' : 'text-rose-600'
                }`}
              >
                <AnimatedNumber value={teamIq} durationMs={650} />
              </span>
              <span className="block text-[12px] font-bold text-slate-500">IQ</span>
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <h4 className="text-[14px] font-bold text-slate-900">
              {pick('مؤشر كفاءة الفريق', 'Team IQ Score')}
            </h4>
            <p className="mt-1 text-[12px] text-slate-500 leading-snug">
              {pick(
                'مقياس مركب من نسبة الإنجاز وتوازن المهام وتقليل التأخيرات.',
                'Composite of completion rate, workload balance, and delays for this period.'
              )}
            </p>
          </div>
        </section>

        {/* Performance Metrics */}
        <section className="space-y-2">
          <h5 className="flex items-center gap-2 text-[14px] font-bold text-slate-900">
            <span className="size-7 rounded-full bg-[var(--phone-accent-soft)] text-[var(--phone-accent)] flex items-center justify-center shrink-0">
              <Gauge className="size-4" />
            </span>
            <span>{pick('مقاييس الأداء', 'Performance Metrics')}</span>
          </h5>

          <div className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] py-3 px-2 grid grid-cols-4 divide-x rtl:divide-x-reverse divide-slate-200 text-center shadow-2xs">
            <div>
              <span className="block text-[16px] font-extrabold tabular-nums text-[var(--phone-accent)]">
                <AnimatedNumber value={completionPct} suffix="%" durationMs={520} />
              </span>
              <span className="block text-[12px] text-slate-500 mt-0.5">
                {pick('الإنجاز', 'Completion')}
              </span>
            </div>
            <div>
              <span className="block text-[16px] font-extrabold text-slate-900 tabular-nums">
                <AnimatedNumber value={doneCount} durationMs={520} />
              </span>
              <span className="block text-[12px] text-slate-500 mt-0.5">
                {pick('مكتمل', 'Done')}
              </span>
            </div>
            <div>
              <span className="block text-[16px] font-extrabold text-blue-600 tabular-nums">
                <AnimatedNumber value={openCount} durationMs={520} />
              </span>
              <span className="block text-[12px] text-slate-500 mt-0.5">
                {pick('مفتوح', 'Open')}
              </span>
            </div>
            <div>
              <span
                className={`block text-[16px] font-extrabold tabular-nums ${
                  overdueCount > 0 ? 'text-rose-600' : 'text-[var(--phone-accent)]'
                }`}
              >
                <AnimatedNumber value={overdueCount} durationMs={520} />
              </span>
              <span className="block text-[12px] text-slate-500 mt-0.5">
                {pick('متأخر', 'Overdue')}
              </span>
            </div>
          </div>
        </section>

        {/* Member Performance */}
        <section className="space-y-2">
          <h5 className="flex items-center gap-2 text-[14px] font-bold text-slate-900">
            <span className="size-7 rounded-full bg-[var(--phone-accent-soft)] text-[var(--phone-accent)] flex items-center justify-center shrink-0">
              <Users className="size-4" />
            </span>
            <span>{pick('أداء الأعضاء', 'Member Performance')}</span>
          </h5>

          <div className="space-y-2">
            {industry.team.map((member, idx) => {
              const memberTasks = periodTasks.filter((t) => t.assigneeId === member.id);
              const memberOpen = memberTasks.filter((t) => t.status !== 'completed').length;
              const pct =
                memberTasks.length > 0
                  ? Math.round(
                      memberTasks.reduce(
                        (s, t) => s + (t.status === 'completed' ? 100 : t.progress),
                        0
                      ) / memberTasks.length
                    )
                  : 0;

              return (
                <div
                  key={member.id}
                  className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] px-3 py-2.5 flex items-center justify-between gap-2 shadow-2xs"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="relative shrink-0">
                      {member.avatar ? (
                        <img
                          src={member.avatar}
                          alt={pick(member.name.ar, member.name.en)}
                          width={36}
                          height={36}
                          loading="lazy"
                          decoding="async"
                          className="size-9 rounded-full object-cover ring-1 ring-slate-200"
                        />
                      ) : (
                        <span className="size-9 rounded-full bg-[var(--phone-accent-soft)] text-[var(--phone-accent)] flex items-center justify-center text-[13px] font-bold">
                          {member.initials}
                        </span>
                      )}
                      <span className="absolute -bottom-0.5 -end-0.5 size-4.5 rounded-full bg-amber-400 text-slate-950 text-[12px] font-extrabold flex items-center justify-center leading-none">
                        {idx + 1}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <p className="text-[13px] font-bold text-slate-900 whitespace-nowrap truncate">
                        {pick(member.name.ar, member.name.en)}
                      </p>
                      <p className="text-[12px] text-slate-500">
                        {memberOpen} {pick('مفتوحة', 'open')}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-xl px-2.5 py-1 text-[12px] font-extrabold bg-[var(--phone-accent-soft)] text-[var(--phone-accent)] border border-[var(--phone-accent-border)] tabular-nums shrink-0">
                    {pct}%
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Live Sector KPIs */}
        <section className="space-y-2">
          <div className="grid grid-cols-1 gap-2">
            {industry.kpis.map((kpi) => {
              const liveVal = Math.min(
                kpi.unit === '%' ? 100 : 9999,
                Math.round((kpi.baseValue + completedSteps * kpi.stepDelta) * 10) / 10
              );
              return (
                <div
                  key={kpi.id}
                  className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] px-3.5 py-2.5 flex items-center justify-between gap-2 shadow-2xs"
                >
                  <span className="text-[13px] font-semibold text-slate-700 truncate">
                    {pick(kpi.label.ar, kpi.label.en)}
                  </span>
                  <span className="text-[15px] font-extrabold tabular-nums text-[var(--phone-accent)] shrink-0">
                    <AnimatedNumber
                      value={liveVal}
                      decimals={Number.isInteger(liveVal) ? 0 : 1}
                      suffix={kpi.unit}
                      durationMs={600}
                    />
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Export Section */}
        <section className="space-y-2.5 pt-1 pb-2">
          <div className="flex items-center gap-2 text-[14px] font-bold text-slate-900">
            <span className="size-7 rounded-full bg-[var(--phone-accent-soft)] text-[var(--phone-accent)] flex items-center justify-center shrink-0">
              <FileText className="size-4" />
            </span>
            <span>{pick('تصدير التقرير', 'Export')}</span>
          </div>

          <p className="text-[12px] text-slate-500 leading-relaxed">
            {pick(
              'يتضمن التصدير الفترة المحددة أعلاه مع رصد التأخيرات وملخصات الأداء.',
              'Export includes the period selected above, plus conflict detection and recent summaries.'
            )}
          </p>

          <button
            type="button"
            onClick={() =>
              onShowToast(
                pick(
                  `تم تصدير تقرير ${industry.name.ar} (${completionPct}%)`,
                  `${industry.name.en} PDF exported (${completionPct}%)`
                )
              )
            }
            className="w-full min-h-[44px] rounded-xl bg-[var(--phone-accent)] text-white text-[14px] font-bold flex items-center justify-center gap-2 shadow-xs cursor-pointer"
          >
            <FileText className="size-4" />
            <span>{pick('تصدير التقرير', 'Export Report')}</span>
          </button>
        </section>
      </div>
    </div>
  );
});

export default PerformanceScreen;
