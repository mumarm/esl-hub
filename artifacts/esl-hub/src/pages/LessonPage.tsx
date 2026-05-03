import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Target, ExternalLink } from "lucide-react";
import { PageShell } from "../components/layout/PageShell";
import { VisualSentence } from "../components/ui/VisualSentence";
import { getLesson, MODULES } from "../data/lessons";

export default function LessonPage() {
  const { moduleSlug, lessonSlug } = useParams<{ moduleSlug: string, lessonSlug: string }>();
  const navigate = useNavigate();
  
  const lesson = getLesson(moduleSlug || "", lessonSlug || "");
  const mod = MODULES.find(m => m.slug === moduleSlug);

  const [selections, setSelections] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState<Record<number, boolean>>({});
  const [completedSet, setCompletedSet] = useState<string[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setSelections({});
    setSubmitted({});
    const stored = localStorage.getItem("esl_hub_completed_lessons");
    setCompletedSet(stored ? JSON.parse(stored) : []);
  }, [lessonSlug]);

  const completed = !!lessonSlug && completedSet.includes(lessonSlug);

  if (!lesson || !mod) {
    return (
      <PageShell active="lessons">
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold text-slate-900">Lesson not found</h2>
          <Link to="/lessons" className="mt-4 text-blue-600 hover:underline">Back to lessons</Link>
        </div>
      </PageShell>
    );
  }

  const lessonIndex = mod.lessons.findIndex(l => l.slug === lessonSlug);
  const prevLesson = lessonIndex > 0 ? mod.lessons[lessonIndex - 1] : null;
  const nextLesson = lessonIndex < mod.lessons.length - 1 ? mod.lessons[lessonIndex + 1] : null;

  const handleMarkComplete = () => {
    const stored = localStorage.getItem("esl_hub_completed_lessons");
    const parsed: string[] = stored ? JSON.parse(stored) : [];
    if (!parsed.includes(lesson.slug)) {
      parsed.push(lesson.slug);
      localStorage.setItem("esl_hub_completed_lessons", JSON.stringify(parsed));
      setCompletedSet(parsed);
    }

    if (nextLesson) {
      navigate(`/lessons/${moduleSlug}/${nextLesson.slug}`);
    } else {
      navigate("/lessons");
    }
  };

  return (
    <PageShell active="lessons">
      <nav className="mb-4 flex items-center gap-1.5 text-sm text-slate-500">
        <Link to="/lessons" className="hover:text-blue-600 transition-colors">Lessons</Link>
        <span>/</span>
        <Link to={`/lessons#${mod.slug}`} className="hover:text-blue-600 transition-colors">{mod.title}</Link>
        <span>/</span>
        <span className="font-medium text-slate-700">{lesson.title}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[1fr_280px]">
        <article className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <header className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                Module {mod.n} · Lesson {lessonIndex + 1} · Level {lesson.level}
              </div>
              {completed && (
                <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700 border border-green-200">
                  <CheckCircle2 className="h-3 w-3" /> Completed
                </span>
              )}
            </div>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
              {lesson.title}
            </h1>
            {lesson.formula && (
              <div className="mt-3 inline-block rounded-lg bg-slate-100 px-3 py-1.5 font-mono text-xs text-slate-700 border border-slate-200">
                {lesson.formula}
              </div>
            )}
          </header>

          <section className="mt-6 rounded-lg border border-blue-200 bg-blue-50/60 p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-blue-700">
              <Target className="h-4 w-4" /> Lesson Objectives
            </div>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
              {lesson.objectives.map((o) => (
                <li key={o} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                  {o}
                </li>
              ))}
            </ul>
          </section>

          {lesson.content_sections.map((sec, i) => (
            <section key={i} className="mt-6 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">{sec.heading}</h2>
              <p className="mt-2 text-sm text-slate-700 whitespace-pre-wrap">{sec.body}</p>
            </section>
          ))}

          {lesson.visual_sentence && (
            <VisualSentence tokens={lesson.visual_sentence.tokens} />
          )}

          {lesson.exercises && lesson.exercises.length > 0 && (
            <section className="mt-6 rounded-lg border border-violet-200 bg-violet-50/40 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-slate-900">Practice ({lesson.exercises.length} questions)</h2>
              </div>

              <div className="space-y-4">
                {lesson.exercises.map((ex, ei) => {
                  const selected = selections[ei];
                  const isSubmitted = !!submitted[ei];
                  const correct = selected === ex.answer;

                  return (
                    <div key={ei} className={`rounded-lg border bg-white p-5 transition-colors ${isSubmitted ? (correct ? 'border-green-300' : 'border-red-300') : 'border-slate-200'}`}>
                      <div className="text-sm font-medium text-slate-900">
                        {ei + 1}. {ex.question}
                      </div>
                      <div className="mt-3 grid gap-2">
                        {ex.options.map((opt, oi) => {
                          const isSelected = selected === oi;
                          const isCorrectOption = oi === ex.answer;

                          let optionClass = "border-slate-200 hover:border-blue-400 hover:bg-blue-50/40";
                          if (isSubmitted) {
                            if (isCorrectOption) optionClass = "border-green-500 bg-green-50 text-green-800";
                            else if (isSelected && !isCorrectOption) optionClass = "border-red-500 bg-red-50 text-red-800";
                            else optionClass = "border-slate-200 opacity-50";
                          } else if (isSelected) {
                            optionClass = "border-blue-500 bg-blue-50 text-blue-800";
                          }

                          return (
                            <label
                              key={opt}
                              className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-sm text-slate-700 transition-colors ${optionClass}`}
                            >
                              <input
                                type="radio"
                                name={`q${ei}`}
                                disabled={isSubmitted}
                                checked={isSelected}
                                onChange={() => setSelections(prev => ({ ...prev, [ei]: oi }))}
                                className="accent-blue-600"
                              />
                              <span>{opt}</span>
                              {isSubmitted && isCorrectOption && <CheckCircle2 className="ml-auto h-4 w-4 text-green-600" />}
                            </label>
                          );
                        })}
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-3">
                        {!isSubmitted ? (
                          <button
                            type="button"
                            disabled={selected === undefined}
                            onClick={() => setSubmitted(prev => ({ ...prev, [ei]: true }))}
                            className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                          >
                            Submit answer
                          </button>
                        ) : (
                          <>
                            <span
                              className={`text-xs font-medium ${correct ? "text-green-700" : "text-red-700"}`}
                            >
                              {correct
                                ? "Correct!"
                                : `Not quite. The correct answer is "${ex.options[ex.answer]}".`}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setSubmitted(prev => {
                                  const { [ei]: _, ...rest } = prev;
                                  return rest;
                                });
                                setSelections(prev => {
                                  const { [ei]: _, ...rest } = prev;
                                  return rest;
                                });
                              }}
                              className="text-xs font-medium text-slate-500 hover:text-blue-600"
                            >
                              Try again
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {lesson.related_resources && lesson.related_resources.length > 0 && (
            <section className="mt-6 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Related resources
              </h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {lesson.related_resources.map((r) => (
                  <li key={r}>
                    <Link
                      to="/resources"
                      className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:border-blue-400 hover:text-blue-600 transition-colors"
                    >
                      {r}
                      <ExternalLink className="h-4 w-4" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="mt-8 flex items-center justify-between">
            {prevLesson ? (
              <Link 
                to={`/lessons/${moduleSlug}/${prevLesson.slug}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" /> Previous
              </Link>
            ) : <div />}
            
            <button 
              onClick={handleMarkComplete}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
            >
              {completed ? "Continue" : "Mark complete & continue"} <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </article>

        <aside className="space-y-5 lg:sticky lg:top-20 lg:self-start hidden lg:block animate-in fade-in slide-in-from-right-4 duration-500 delay-100">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Module {mod.n} · {mod.title}
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div 
                className="h-full rounded-full bg-gradient-to-r from-blue-600 to-violet-500 transition-all"
                style={{ width: `${Math.round(((lessonIndex + 1) / mod.lessons.length) * 100)}%` }}
              />
            </div>
            <div className="mt-1.5 text-xs text-slate-500">{lessonIndex + 1} of {mod.lessons.length} lessons</div>

            <ul className="mt-4 space-y-1">
              {mod.lessons.map((l, i) => {
                const isCurrent = i === lessonIndex;
                const isCompleted = completedSet.includes(l.slug);

                return (
                  <li key={l.slug}>
                    <Link
                      to={`/lessons/${mod.slug}/${l.slug}`}
                      className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm transition-colors ${
                        isCurrent
                          ? "bg-blue-50 font-medium text-blue-700"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <span
                        className={`grid h-4 w-4 place-items-center rounded-full text-[10px] flex-shrink-0 transition-colors ${
                          isCurrent
                            ? "bg-blue-600 text-white"
                            : isCompleted
                              ? "bg-green-500 text-white"
                              : "bg-slate-200 text-slate-600"
                        }`}
                      >
                        {isCompleted && !isCurrent ? "✓" : i + 1}
                      </span>
                      <span className="truncate">{l.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
