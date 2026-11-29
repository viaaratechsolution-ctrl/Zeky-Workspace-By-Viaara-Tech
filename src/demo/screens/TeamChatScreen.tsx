import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BellPlus,
  CalendarPlus,
  Camera,
  CheckCircle2,
  ClipboardList,
  FileText,
  Image as ImageIcon,
  Lock,
  Mic,
  MoreVertical,
  Paperclip,
  Send,
  Smile,
  Square,
  Users,
  Video,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useMotionProfile } from '../../utils/motion';
import {
  IndustryConfig,
  IndustryTeamMember,
  RuntimeMessage,
  RuntimeTask,
} from '../demoTypes';

interface TeamChatScreenProps {
  industry: IndustryConfig;
  messages: RuntimeMessage[];
  tasks: RuntimeTask[];
  teamMap: Record<string, IndustryTeamMember>;
  isColleagueTyping?: boolean;
  onSendMessage: (text: string) => void;
  onOpenTask: (taskId: string) => void;
  onOpenCreateTask: () => void;
  onBack: () => void;
  onShowToast: (msg: string) => void;
}

export const TeamChatScreen: React.FC<TeamChatScreenProps> = React.memo(({
  industry,
  messages,
  tasks,
  teamMap,
  isColleagueTyping = false,
  onSendMessage,
  onOpenTask,
  onOpenCreateTask,
  onBack,
  onShowToast,
}) => {
  const { isRtl, pick } = useLanguage();
  const { isLiteMode, prefersReducedMotion } = useMotionProfile();
  const minimalMotion = isLiteMode || prefersReducedMotion;
  const [input, setInput] = useState('');
  const [showSecureBanner, setShowSecureBanner] = useState(true);
  const [showSendSheet, setShowSendSheet] = useState(false);
  const [showInfoView, setShowInfoView] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);

  const threadRef = useRef<HTMLDivElement | null>(null);
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const tasksMap = Object.fromEntries(tasks.map((t) => [t.id, t]));

  // Auto-scroll chat thread inside phone container to latest message
  useEffect(() => {
    const el = threadRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages.length, showInfoView, isColleagueTyping]);

  // Live voice note recording timer
  useEffect(() => {
    if (!isRecording) return;
    const timer = window.setInterval(() => {
      setRecordSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRecording]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setInput('');
  };

  const handleToggleRecord = () => {
    if (!isRecording) {
      setRecordSeconds(1);
      setIsRecording(true);
      return;
    }
    const duration = `0:${String(Math.max(1, recordSeconds)).padStart(2, '0')}`;
    setIsRecording(false);
    setRecordSeconds(0);
    onSendMessage(
      pick(`🎤 رسالة صوتية (${duration})`, `🎤 Voice note (${duration})`)
    );
  };

  // Channel Info Subview
  if (showInfoView) {
    return (
      <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden bg-[var(--phone-bg)] text-start">
        <div className="shrink-0 bg-[var(--phone-surface)] border-b border-[var(--phone-border)] px-3 py-2 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setShowInfoView(false)}
            aria-label={pick('رجوع', 'Back')}
            className="size-10 rounded-full flex items-center justify-center text-slate-800 hover:bg-slate-100 cursor-pointer"
          >
            <BackArrow className="size-5" />
          </button>
          <span className="text-[15px] font-bold text-slate-900">{pick('المعلومات', 'Info')}</span>
          <span className="size-10" aria-hidden="true" />
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto touch-scroll no-scrollbar p-3.5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="size-11 rounded-full bg-[var(--phone-accent)] text-white flex items-center justify-center shrink-0">
                <Users className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[14px] font-bold text-slate-900 truncate">
                  {pick(industry.workspace.name.ar, industry.workspace.name.en)} •{' '}
                  {pick('القناة', 'Channel')}
                </p>
                <p className="text-[12px] text-slate-500">
                  {industry.team.length} {pick('أعضاء', 'members')}
                </p>
              </div>
            </div>
            <span className="rounded-full bg-[var(--phone-accent-soft)] border border-[var(--phone-accent-border)] text-[var(--phone-accent)] px-2.5 py-1 text-[12px] font-bold shrink-0">
              {pick('مجموعة', 'Group')}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3 text-center">
              <span className="block text-[18px] font-extrabold text-slate-900 tabular-nums">
                {tasks.length}
              </span>
              <span className="text-[12px] text-slate-500">{pick('المهام', 'Tasks')}</span>
            </div>
            <div className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3 text-center">
              <span className="block text-[18px] font-extrabold text-slate-900 tabular-nums">
                {industry.team.length}
              </span>
              <span className="text-[12px] text-slate-500">{pick('الأعضاء', 'Members')}</span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[13px] font-bold text-slate-700">
              {pick('أعضاء المجموعة', 'Group Members')}
            </p>
            {industry.team.map((m, idx) => (
              <div
                key={m.id}
                className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3 flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {m.avatar ? (
                    <img
                      src={m.avatar}
                      alt={pick(m.name.ar, m.name.en)}
                      width={36}
                      height={36}
                      loading="lazy"
                      decoding="async"
                      className="size-9 rounded-full object-cover shrink-0"
                    />
                  ) : (
                    <span className="size-9 rounded-full bg-[var(--phone-accent-soft)] text-[var(--phone-accent)] flex items-center justify-center text-[12px] font-bold shrink-0">
                      {m.initials}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="text-[13px] font-bold text-slate-900 whitespace-nowrap truncate">
                      {pick(m.name.ar, m.name.en)}
                    </p>
                    <p className="text-[12px] text-slate-500 truncate">{pick(m.role.ar, m.role.en)}</p>
                  </div>
                </div>
                {idx === 0 && (
                  <span className="rounded-full bg-[var(--phone-accent-soft)] text-[var(--phone-accent)] px-2.5 py-0.5 text-[12px] font-bold shrink-0">
                    {pick('أنت', 'You')}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden bg-[var(--phone-bg)] text-start">
      {/* Pinned Channel Header */}
      <div className="shrink-0 px-3 py-2 bg-[var(--phone-surface)] border-b border-[var(--phone-border)] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <button
            type="button"
            onClick={onBack}
            aria-label={pick('رجوع', 'Back')}
            className="size-10 rounded-full flex items-center justify-center text-slate-800 hover:bg-slate-100 cursor-pointer shrink-0"
          >
            <BackArrow className="size-5" />
          </button>

          <span className="size-9 rounded-full bg-[var(--phone-accent)] text-white flex items-center justify-center shrink-0">
            <Users className="size-4.5" />
          </span>

          <div className="min-w-0 flex-1">
            <p className="text-[14px] font-bold text-slate-900 leading-tight truncate">
              {pick(industry.workspace.name.ar, industry.workspace.name.en)} •{' '}
              {pick('القناة', 'Channel')}
            </p>
            <p className="text-[12px] text-slate-500 leading-tight">
              {industry.team.length} {pick('أعضاء', 'members')}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowInfoView(true)}
          aria-label={pick('معلومات القناة', 'Channel info')}
          className="size-10 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
        >
          <MoreVertical className="size-4.5" />
        </button>
      </div>

      {/* Pinned Secure Chat Banner */}
      {showSecureBanner && (
        <div className="shrink-0 mx-3 mt-2 rounded-xl bg-[var(--phone-accent-soft)] border border-[var(--phone-accent-border)] px-3 py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="size-6 rounded-full bg-white text-[var(--phone-accent)] flex items-center justify-center shrink-0 border border-[var(--phone-accent-border)]">
              <Lock className="size-3.5" />
            </span>
            <div className="min-w-0">
              <span className="block text-[12px] font-bold text-slate-900 leading-tight">
                {pick('محادثة آمنة', 'Secure chat')}
              </span>
              <span className="block text-[12px] text-slate-600 leading-tight truncate">
                {pick('محمية أثناء النقل والتخزين.', 'Protected in transit and storage.')}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowSecureBanner(false)}
            aria-label={pick('إخفاء', 'Hide')}
            className="size-10 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 cursor-pointer shrink-0"
          >
            <X className="size-4" />
          </button>
        </div>
      )}

      {/* Scrollable Messages Thread (Auto-scrolls to bottom) */}
      <div
        ref={threadRef}
        className="flex-1 min-h-0 overflow-y-auto touch-scroll no-scrollbar px-3.5 py-3 space-y-3"
      >
        {messages.map((msg) => {
          const sender = teamMap[msg.senderId] || industry.team[0];
          const attachedTask = msg.attachedTaskId ? tasksMap[msg.attachedTaskId] : undefined;
          const isSelf = Boolean(msg.isSelf);

          const messageBody = (
            <>
              {attachedTask && (
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => onOpenTask(attachedTask.id)}
                    className="min-h-[40px] inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 hover:border-[var(--phone-accent)] px-3 py-1.5 text-[12px] transition cursor-pointer shadow-2xs"
                  >
                    <ClipboardList className="size-4 text-amber-600 shrink-0" />
                    <span className="font-semibold text-slate-700">
                      {pick('تمت إضافة مهمة للفريق', 'Team task added')}
                    </span>
                    <span className="rounded-full bg-[var(--phone-accent-soft)] text-[var(--phone-accent)] px-2.5 py-0.5 text-[12px] font-bold">
                      {pick('عرض', 'View')}
                    </span>
                  </button>
                </div>
              )}

              {msg.text && (
                <div className={`flex flex-col ${isSelf ? 'items-end' : 'items-start'} space-y-1`}>
                  {!isSelf && (
                    <span className="text-[12px] font-bold text-slate-700 px-1 whitespace-nowrap">
                      {pick(sender.name.ar, sender.name.en)}
                    </span>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl px-3 py-2 text-[12px] leading-relaxed break-words shadow-2xs ${
                      isSelf
                        ? 'bg-[var(--phone-accent)] text-white font-medium'
                        : 'bg-[var(--phone-surface)] border border-[var(--phone-border)] text-slate-800'
                    }`}
                  >
                    <p>{pick(msg.text.ar, msg.text.en)}</p>
                  </div>

                  <span className="text-[12px] text-slate-400 px-1">
                    {pick(msg.time.ar, msg.time.en)}
                  </span>
                </div>
              )}
            </>
          );

          if (minimalMotion) {
            return (
              <div key={msg.id} className="space-y-2">
                {messageBody}
              </div>
            );
          }

          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="space-y-2"
            >
              {messageBody}
            </motion.div>
          );
        })}

        {isColleagueTyping && !minimalMotion && (
          <div className="flex items-start">
            <div
              aria-label={pick('جاري الكتابة', 'Typing')}
              className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] px-3.5 py-2.5 inline-flex items-center gap-1.5 shadow-2xs"
            >
              <span className="size-1.5 rounded-full bg-slate-400 typing-dot-1" />
              <span className="size-1.5 rounded-full bg-slate-400 typing-dot-2" />
              <span className="size-1.5 rounded-full bg-slate-400 typing-dot-3" />
            </div>
          </div>
        )}
      </div>

      {/* Pinned Composer Bar (Always Visible Above Bottom Nav: Input + Voice Record Mic + Send) */}
      <form
        onSubmit={handleSubmit}
        className="shrink-0 bg-[var(--phone-surface)] border-t border-[var(--phone-border)] px-2.5 py-2 flex items-center gap-1.5"
      >
        <div className="flex-1 min-w-0 min-h-[42px] rounded-full bg-slate-100 border border-slate-200 px-2.5 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onSendMessage('👍')}
            aria-label={pick('إيموجي', 'Emoji')}
            className="size-10 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-800 cursor-pointer shrink-0"
          >
            <Smile className="size-4" />
          </button>

          {isRecording ? (
            <span className={`flex-1 min-w-0 text-[12px] font-bold text-rose-600 truncate ${minimalMotion ? '' : 'animate-pulse'}`}>
              {pick(
                `جاري التسجيل... 0:${String(recordSeconds).padStart(2, '0')}`,
                `Recording... 0:${String(recordSeconds).padStart(2, '0')}`
              )}
            </span>
          ) : (
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={pick('اكتب رسالة...', 'Type a message...')}
              className="flex-1 min-w-0 bg-transparent text-[13px] text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
          )}

          <button
            type="button"
            onClick={() => setShowSendSheet(true)}
            aria-label={pick('كاميرا أو مرفق', 'Attach or quick action')}
            className="size-10 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-800 cursor-pointer shrink-0"
          >
            <Paperclip className="size-4" />
          </button>
        </div>

        {/* Voice Record (Mic) Button — Always Visible */}
        <button
          type="button"
          onClick={handleToggleRecord}
          aria-label={
            isRecording
              ? pick('إيقاف وإرسال التسجيل الصوتي', 'Stop and send voice note')
              : pick('تسجيل رسالة صوتية', 'Record voice message')
          }
          className={`size-10 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition shadow-2xs ${
            isRecording
              ? 'bg-rose-600 text-white'
              : 'bg-[var(--phone-accent-soft)] border border-[var(--phone-accent-border)] text-[var(--phone-accent)] hover:bg-teal-100'
          }`}
        >
          {isRecording ? <Square className="size-4 fill-current" /> : <Mic className="size-4.5" />}
        </button>

        {/* Send Button — Always Visible */}
        <button
          type="submit"
          aria-label={pick('إرسال', 'Send')}
          className="size-10 rounded-full bg-[var(--phone-accent)] text-white flex items-center justify-center shrink-0 cursor-pointer shadow-2xs"
        >
          <Send className={`size-4 ${isRtl ? '-scale-x-100' : ''}`} />
        </button>
      </form>

      {/* "Send or Create" Bottom Sheet inside Phone */}
      {showSendSheet && (
        <div className="absolute inset-0 z-40 bg-slate-950/45 flex items-end">
          <div className="w-full rounded-t-3xl bg-white border-t border-slate-200 p-4 space-y-4 shadow-2xl">
            <div className="w-10 h-1 rounded-full bg-slate-300 mx-auto" />

            <div className="flex items-center justify-between">
              <div>
                <p className="text-[15px] font-bold text-slate-900">
                  {pick('إرسال أو إنشاء', 'Send or Create')}
                </p>
                <p className="text-[12px] text-slate-500">
                  {pick('وسائط ومهام سريعة من نفس الشاشة', 'Media & quick tasks from same screen')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowSendSheet(false)}
                className="min-h-[40px] rounded-full bg-[var(--phone-accent-soft)] text-[var(--phone-accent)] px-3 py-1.5 text-[12px] font-bold cursor-pointer"
              >
                {pick('إغلاق', 'Close')}
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center">
              {(
                [
                  { label: pick('معرض', 'Gallery'), icon: ImageIcon, cls: 'bg-indigo-50 text-indigo-600' },
                  { label: pick('كاميرا', 'Camera'), icon: Camera, cls: 'bg-blue-50 text-blue-600' },
                  { label: pick('فيديو', 'Video'), icon: Video, cls: 'bg-rose-50 text-rose-600' },
                  { label: pick('ملف', 'File'), icon: FileText, cls: 'bg-[var(--phone-accent-soft)] text-[var(--phone-accent)]' },
                ] as const
              ).map((m) => {
                const MIcon = m.icon;
                return (
                  <button
                    key={m.label}
                    type="button"
                    onClick={() => {
                      setShowSendSheet(false);
                      onShowToast(pick(`تم فتح: ${m.label}`, `Opened: ${m.label}`));
                    }}
                    className="rounded-2xl bg-slate-50 border border-slate-200 p-2.5 flex flex-col items-center gap-1.5 cursor-pointer"
                  >
                    <span className={`size-9 rounded-full flex items-center justify-center ${m.cls}`}>
                      <MIcon className="size-4" />
                    </span>
                    <span className="text-[12px] font-medium text-slate-700">{m.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-2">
              <p className="text-[13px] font-bold text-slate-900">
                {pick('إجراءات سريعة', 'Quick Actions')}
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowSendSheet(false);
                    onOpenCreateTask();
                  }}
                  className="min-h-[40px] inline-flex items-center gap-1.5 rounded-full bg-[var(--phone-accent-soft)] border border-[var(--phone-accent-border)] text-[var(--phone-accent)] px-3 py-2 text-[12px] font-bold cursor-pointer"
                >
                  <CheckCircle2 className="size-4" />
                  <span>{pick('إضافة مهمة', 'Add Task')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowSendSheet(false);
                    onOpenCreateTask();
                  }}
                  className="min-h-[40px] inline-flex items-center gap-1.5 rounded-full bg-[var(--phone-accent-soft)] border border-[var(--phone-accent-border)] text-[var(--phone-accent)] px-3 py-2 text-[12px] font-bold cursor-pointer"
                >
                  <CalendarPlus className="size-4" />
                  <span>{pick('إضافة موعد', 'Add Appointment')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowSendSheet(false);
                    onShowToast(pick('تم ضبط تذكير سريع للقناة', 'Quick reminder set'));
                  }}
                  className="min-h-[40px] inline-flex items-center gap-1.5 rounded-full bg-[var(--phone-accent-soft)] border border-[var(--phone-accent-border)] text-[var(--phone-accent)] px-3 py-2 text-[12px] font-bold cursor-pointer"
                >
                  <BellPlus className="size-4" />
                  <span>{pick('تذكير سريع', 'Quick Reminder')}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

export default TeamChatScreen;
