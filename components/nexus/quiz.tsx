'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, RotateCcw, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'
import { quizQuestions } from './quiz-data'

const letters = ['A', 'B', 'C', 'D']

function scoreMessage(score: number, total: number) {
  const ratio = score / total
  if (ratio === 1) return 'Perfect score. Your security fundamentals are solid.'
  if (ratio >= 0.6) return 'Good work. Review the explanations below to close the gaps.'
  return 'A great starting point. Revisit the training modules and try again.'
}

export function Quiz() {
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(() => quizQuestions.map(() => null))
  const [finished, setFinished] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const isFirstRender = useRef(true)

  const total = quizQuestions.length
  const question = quizQuestions[current]
  const selected = answers[current]
  const answered = selected !== null
  const score = answers.filter((a, i) => a === quizQuestions[i].answerIndex).length

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    headingRef.current?.focus()
  }, [current, finished])

  const choose = (index: number) => {
    if (answered) return
    setAnswers((prev) => prev.map((a, i) => (i === current ? index : a)))
  }

  const next = () => {
    if (current < total - 1) setCurrent((c) => c + 1)
    else setFinished(true)
  }

  const restart = () => {
    setAnswers(quizQuestions.map(() => null))
    setCurrent(0)
    setFinished(false)
  }

  const progress = finished ? 100 : ((current + (answered ? 1 : 0)) / total) * 100

  return (
    <section id="quiz" aria-labelledby="quiz-title" className="relative py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-5">
        <SectionHeading id="quiz-title" eyebrow="Knowledge Check" title="Test what you have learned.">
          <p>Five beginner-friendly questions. Each answer comes with a short explanation.</p>
        </SectionHeading>

        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_0_80px_-30px_rgba(34,211,238,0.35)]">
            <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
              <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
                <span className="pulse-dot size-2 rounded-full bg-primary" aria-hidden="true" />
                nexus://lab/quiz
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                {finished ? 'complete' : `question ${current + 1} / ${total}`}
              </span>
            </div>

            <div
              className="h-1 bg-secondary"
              role="progressbar"
              aria-label="Quiz progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
            >
              <div className="h-full bg-primary transition-[width] duration-500 ease-out" style={{ width: `${progress}%` }} />
            </div>

            {finished ? (
              <div key="results" className="quiz-enter flex flex-col gap-10 p-6 md:p-10">
                <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                  <div className="flex flex-col gap-3">
                    <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">Final score</p>
                    <h3
                      ref={headingRef}
                      tabIndex={-1}
                      className="text-5xl font-semibold tracking-tight text-foreground outline-none md:text-7xl"
                    >
                      {score}
                      <span className="text-muted-foreground">{` / ${total}`}</span>
                    </h3>
                    <p className="text-pretty leading-relaxed text-muted-foreground">{scoreMessage(score, total)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={restart}
                    className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground shadow-[0_0_30px_-6px_rgba(34,211,238,0.7)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 md:self-auto"
                  >
                    <RotateCcw className="size-4" aria-hidden="true" />
                    Restart quiz
                  </button>
                </div>

                <ol className="flex flex-col gap-3">
                  {quizQuestions.map((q, i) => {
                    const correct = answers[i] === q.answerIndex
                    return (
                      <li
                        key={q.id}
                        className="quiz-enter flex gap-4 rounded-xl border border-border bg-background/40 p-5"
                        style={{ animationDelay: `${i * 80}ms` }}
                      >
                        <span
                          className={cn(
                            'flex size-7 shrink-0 items-center justify-center rounded-full border',
                            correct
                              ? 'border-primary/50 bg-primary/10 text-primary'
                              : 'border-destructive/50 bg-destructive/10 text-destructive',
                          )}
                        >
                          {correct ? <Check className="size-4" aria-hidden="true" /> : <X className="size-4" aria-hidden="true" />}
                          <span className="sr-only">{correct ? 'Correct' : 'Incorrect'}</span>
                        </span>
                        <div className="flex flex-col gap-2">
                          <p className="font-medium text-foreground">{q.question}</p>
                          <p className="font-mono text-xs text-muted-foreground">
                            {'Answer: '}
                            <span className="text-primary">{q.options[q.answerIndex]}</span>
                            {!correct && answers[i] !== null && (
                              <>
                                {' · You chose: '}
                                <span className="text-destructive">{q.options[answers[i] as number]}</span>
                              </>
                            )}
                          </p>
                          <p className="text-sm leading-relaxed text-muted-foreground">{q.explanation}</p>
                        </div>
                      </li>
                    )
                  })}
                </ol>
              </div>
            ) : (
              <div key={question.id} className="quiz-enter grid gap-8 p-6 md:grid-cols-[1fr_1.2fr] md:gap-12 md:p-10">
                <div className="flex flex-col gap-4">
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">{question.topic}</p>
                  <h3
                    ref={headingRef}
                    tabIndex={-1}
                    className="text-balance text-2xl font-semibold leading-snug tracking-tight text-foreground outline-none md:text-3xl"
                  >
                    {question.question}
                  </h3>
                </div>

                <div className="flex flex-col gap-5">
                  <fieldset className="flex flex-col gap-3">
                    <legend className="sr-only">Choose an answer</legend>
                    {question.options.map((option, i) => {
                      const isSelected = selected === i
                      const isCorrect = i === question.answerIndex
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => choose(i)}
                          aria-disabled={answered}
                          aria-pressed={isSelected}
                          className={cn(
                            'group flex items-center gap-4 rounded-xl border bg-background/40 p-4 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2',
                            !answered && 'border-border hover:-translate-y-0.5 hover:border-primary/60',
                            answered && isCorrect && 'border-primary bg-primary/10',
                            answered && isSelected && !isCorrect && 'border-destructive bg-destructive/10',
                            answered && !isSelected && !isCorrect && 'border-border opacity-50',
                            answered && 'cursor-default',
                          )}
                        >
                          <span
                            className={cn(
                              'flex size-8 shrink-0 items-center justify-center rounded-md border font-mono text-xs transition-colors',
                              answered && isCorrect
                                ? 'border-primary bg-primary text-primary-foreground'
                                : answered && isSelected
                                  ? 'border-destructive bg-destructive text-background'
                                  : 'border-border bg-secondary text-muted-foreground group-hover:text-primary',
                            )}
                            aria-hidden="true"
                          >
                            {answered && isCorrect ? (
                              <Check className="size-4" />
                            ) : answered && isSelected ? (
                              <X className="size-4" />
                            ) : (
                              letters[i]
                            )}
                          </span>
                          <span className="leading-relaxed text-foreground">{option}</span>
                        </button>
                      )
                    })}
                  </fieldset>

                  <div aria-live="polite">
                    {answered && (
                      <div className="quiz-enter flex flex-col gap-4 rounded-xl border border-border bg-secondary/40 p-5">
                        <p
                          className={cn(
                            'flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em]',
                            selected === question.answerIndex ? 'text-primary' : 'text-destructive',
                          )}
                        >
                          {selected === question.answerIndex ? 'Correct' : 'Not quite'}
                        </p>
                        <p className="text-sm leading-relaxed text-muted-foreground">{question.explanation}</p>
                        <button
                          type="button"
                          onClick={next}
                          className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2"
                        >
                          {current < total - 1 ? 'Next question' : 'See results'}
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
