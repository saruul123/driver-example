"use client"

import { useState } from "react"
import { BookOpen, CheckCircle, ChevronRight, Clock, Download, Lock, Play, RotateCcw, Trophy, QrCode, X } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { useAdminDemo } from "@/components/admin/admin-demo-context"
import type { QuizQuestion } from "@/components/admin/admin-demo-context"
import { generateTheoryCode } from "@/lib/lesson-codes"

interface TheoryScreenProps {
  onNotify: (message: string) => void
}

type View = "modules" | "quiz"

export function TheoryScreen({ onNotify }: TheoryScreenProps) {
  const { theoryItems, tests, students } = useAdminDemo()
  const currentStudent = students.find((s) => s.status === "active") ?? students[0]

  const [activeView, setActiveView] = useState<View>("modules")
  const [showTheoryCode, setShowTheoryCode] = useState(false)
  const [activeTestId, setActiveTestId] = useState<string | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)

  // Group theory items by module
  const grouped = Array.from(
    new Map(theoryItems.map((item) => [item.module, theoryItems.filter((e) => e.module === item.module)])).entries()
  )

  const totalCompleted = Math.round((currentStudent?.videosCompleted ?? 0) / Math.max(1, grouped.length))
  const totalItems = theoryItems.length
  const completedItems = Math.min(totalItems, Math.round(((currentStudent?.videosCompleted ?? 0) / 10) * totalItems))
  const overallProgress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0

  // Active test for quiz
  const publishedTests = tests.filter((t) => t.status === "published" && (t.questions?.length ?? 0) > 0)
  const activeTest = publishedTests.find((t) => t.id === activeTestId) ?? publishedTests[0]
  const quizQuestions: QuizQuestion[] = activeTest?.questions ?? []

  const startQuiz = (testId: string) => {
    setActiveTestId(testId)
    resetQuiz()
    setActiveView("quiz")
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowExplanation(false)
    setScore(0)
    setShowResult(false)
  }

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return
    setSelectedAnswer(index)
    if (index === quizQuestions[currentQuestion].correct) {
      setScore((s) => s + 1)
    }
    const hasExplanation = !!quizQuestions[currentQuestion].explanation
    if (hasExplanation) {
      setShowExplanation(true)
    } else {
      advanceQuestion(index)
    }
  }

  const advanceQuestion = (answeredIndex?: number) => {
    const idx = answeredIndex ?? selectedAnswer ?? 0
    void idx
    setShowExplanation(false)
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion((c) => c + 1)
      setSelectedAnswer(null)
    } else {
      setShowResult(true)
    }
  }

  return (
    <div className="px-5 pb-32">
      {/* Header */}
      <header className="py-5">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground tracking-tight">Онолын хичээл</h1>
            <p className="text-muted-foreground text-sm mt-1">Бичгийн шалгалтад бэлдээрэй</p>
          </div>
          <button
            onClick={() => setShowTheoryCode(true)}
            className="flex items-center gap-1.5 px-3 py-2 bg-accent/10 text-accent rounded-xl text-xs font-semibold hover:bg-accent/20 transition-colors"
          >
            <QrCode className="w-3.5 h-3.5" />
            Ирцийн код
          </button>
        </div>
      </header>

      {/* Theory attendance code dialog */}
      <Dialog open={showTheoryCode} onOpenChange={setShowTheoryCode}>
        <DialogContent className="max-w-sm mx-auto">
          <DialogHeader className="text-center">
            <div className="w-14 h-14 rounded-2xl mx-auto mb-3 bg-accent/10 flex items-center justify-center">
              <QrCode className="w-7 h-7 text-accent" />
            </div>
            <DialogTitle className="text-lg">Бичгийн ирцийн код</DialogTitle>
            <DialogDescription className="text-sm">
              Онолын хичээлд ирсэн кодоо багш / администраторт өгнө үү
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center gap-3 my-6">
            {generateTheoryCode(currentStudent?.id ?? "student-1").split("").map((digit, i) => (
              <div
                key={i}
                className="w-14 h-16 rounded-2xl flex items-center justify-center text-3xl font-bold shadow-sm border-2 border-accent/30 bg-accent/5 text-accent"
              >
                {digit}
              </div>
            ))}
          </div>
          <div className="text-center text-xs text-muted-foreground bg-muted/50 rounded-xl p-3 mb-4">
            <p className="font-semibold text-foreground mb-0.5">{currentStudent?.name}</p>
            <p>Ирцийг бүртгүүлэхдээ энэ кодыг багшид өгнө үү.</p>
          </div>
          <Button variant="outline" className="w-full" onClick={() => setShowTheoryCode(false)}>
            <X className="w-4 h-4 mr-2" />
            Хаах
          </Button>
        </DialogContent>
      </Dialog>

      {/* Progress overview */}
      <Card className="p-4 mb-5 bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xs text-muted-foreground font-medium">Нийт ахиц</p>
            <p className="text-2xl font-bold text-foreground">{overallProgress}%</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
            <Trophy className="w-6 h-6 text-accent" />
          </div>
        </div>
        <Progress value={overallProgress} className="h-2 mb-2" />
        <p className="text-[10px] text-muted-foreground">{completedItems}/{totalItems} хичээл дууссан</p>
      </Card>

      {/* View toggle */}
      <div className="flex gap-2 mb-5 p-1 bg-muted/50 rounded-xl">
        <Button
          variant={activeView === "modules" ? "default" : "ghost"}
          size="sm"
          className={`flex-1 rounded-lg text-xs h-9 ${activeView === "modules" ? "shadow-sm" : ""}`}
          onClick={() => setActiveView("modules")}
        >
          <BookOpen className="w-3.5 h-3.5 mr-1.5" />
          Судлах
        </Button>
        <Button
          variant={activeView === "quiz" ? "default" : "ghost"}
          size="sm"
          className={`flex-1 rounded-lg text-xs h-9 ${activeView === "quiz" ? "shadow-sm" : ""}`}
          onClick={() => { setActiveView("quiz"); resetQuiz() }}
        >
          <Play className="w-3.5 h-3.5 mr-1.5" />
          Тест өгөх
        </Button>
      </div>

      {activeView === "modules" ? (
        <div className="space-y-5">
          {grouped.map(([moduleName, items], groupIdx) => {
            const doneCount = Math.min(items.length, Math.round(totalCompleted * (groupIdx === 0 ? 1 : 0.5)))
            const allDone = doneCount >= items.length
            const locked = items.every((i) => i.status === "draft")

            return (
              <div key={moduleName}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">{moduleName}</h3>
                  <span className="text-[10px] text-muted-foreground">{doneCount}/{items.length}</span>
                </div>
                <div className="space-y-2">
                  {items.map((item) => (
                    <TheoryItemCard
                      key={item.id}
                      item={item}
                      locked={locked}
                      onOpen={() => {
                        if (locked) {
                          onNotify(`${item.title} одоогоор түгжээтэй байна. Өмнөх хичээлүүдээ дуусгаарай.`)
                          return
                        }
                        onNotify(`"${item.title}" нээгдлээ.`)
                      }}
                      onDownload={() => onNotify(`"${item.title}" файл татагдаж байна...`)}
                    />
                  ))}
                </div>
                {allDone && (
                  <div className="mt-2 flex items-center gap-1.5 text-[11px] text-emerald-600 font-medium">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Модуль дууссан
                  </div>
                )}
              </div>
            )
          })}
        </div>
      ) : (
        /* Quiz section */
        <QuizView
          publishedTests={publishedTests}
          activeTest={activeTest ?? null}
          questions={quizQuestions}
          currentQuestion={currentQuestion}
          selectedAnswer={selectedAnswer}
          showExplanation={showExplanation}
          score={score}
          showResult={showResult}
          onSelectTest={startQuiz}
          onAnswer={handleAnswer}
          onAdvance={advanceQuestion}
          onReset={() => { resetQuiz() }}
          onFinish={() => {
            onNotify(`Тест дууслаа! ${quizQuestions.length}-с ${score} оноо авлаа.`)
            setActiveView("modules")
          }}
        />
      )}
    </div>
  )
}

/* ─── Theory item card ─────────────────────────────────────── */

function TheoryItemCard({
  item,
  locked,
  onOpen,
  onDownload,
}: {
  item: ReturnType<typeof useAdminDemo>["theoryItems"][number]
  locked: boolean
  onOpen: () => void
  onDownload: () => void
}) {
  const isVideo = item.type === "video"
  const isFile = item.type === "file"

  return (
    <Card
      onClick={locked ? onOpen : onOpen}
      className={`overflow-hidden transition-all ${locked ? "opacity-50" : "cursor-pointer hover:shadow-md hover:border-primary/20"}`}
    >
      {/* Video thumbnail */}
      {isVideo && (
        <div className="relative w-full h-36 bg-muted overflow-hidden">
          {item.thumbnailUrl ? (
            <img src={item.thumbnailUrl} alt={item.title} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
              <Play className="w-10 h-10 text-primary/20" />
            </div>
          )}
          <div className="absolute inset-0 flex items-center justify-center bg-black/25">
            <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
              {locked
                ? <Lock className="w-5 h-5 text-muted-foreground" />
                : <Play className="w-5 h-5 text-primary ml-0.5" />
              }
            </div>
          </div>
          <div className="absolute bottom-2 right-2 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded">
            {item.duration}
          </div>
        </div>
      )}

      <div className="p-3">
        <div className="flex items-start gap-3">
          {!isVideo && (
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${locked ? "bg-muted" : "bg-primary/10"}`}>
              {locked
                ? <Lock className="w-4 h-4 text-muted-foreground" />
                : isFile
                  ? <Download className="w-4 h-4 text-primary" />
                  : <BookOpen className="w-4 h-4 text-primary" />
              }
            </div>
          )}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-1">
              <p className="font-semibold text-foreground text-sm leading-snug">{item.title}</p>
              {!locked && !isVideo && <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />}
            </div>
            {item.description && (
              <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-2">{item.description}</p>
            )}
            <div className="flex items-center gap-2 mt-1.5 flex-wrap">
              {!isVideo && (
                <span className="text-[10px] text-muted-foreground flex items-center gap-0.5">
                  <Clock className="w-3 h-3" /> {item.duration}
                </span>
              )}
              {item.downloadable && !locked && (
                <button
                  onClick={(e) => { e.stopPropagation(); onDownload() }}
                  className="text-[10px] text-primary flex items-center gap-0.5 font-medium hover:underline"
                >
                  <Download className="w-3 h-3" /> Татаж авах
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}

/* ─── Quiz view ────────────────────────────────────────────── */

function QuizView({
  publishedTests,
  activeTest,
  questions,
  currentQuestion,
  selectedAnswer,
  showExplanation,
  score,
  showResult,
  onSelectTest,
  onAnswer,
  onAdvance,
  onReset,
  onFinish,
}: {
  publishedTests: ReturnType<typeof useAdminDemo>["tests"]
  activeTest: ReturnType<typeof useAdminDemo>["tests"][number] | null
  questions: QuizQuestion[]
  currentQuestion: number
  selectedAnswer: number | null
  showExplanation: boolean
  score: number
  showResult: boolean
  onSelectTest: (id: string) => void
  onAnswer: (index: number) => void
  onAdvance: () => void
  onReset: () => void
  onFinish: () => void
}) {
  if (publishedTests.length === 0) {
    return (
      <Card className="p-8 text-center">
        <p className="text-muted-foreground text-sm">Идэвхтэй тест байхгүй байна.</p>
      </Card>
    )
  }

  /* Test selector */
  if (publishedTests.length > 1) {
    return (
      <div className="space-y-3">
        <p className="text-sm font-medium text-muted-foreground mb-1">Тест сонгоно уу</p>
        {publishedTests.map((t) => (
          <Card
            key={t.id}
            onClick={() => onSelectTest(t.id)}
            className={`p-4 cursor-pointer hover:border-primary/30 transition-colors ${activeTest?.id === t.id ? "border-primary ring-1 ring-primary" : ""}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-foreground text-sm">{t.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{t.module} · {t.questions?.length ?? 0} асуулт</p>
              </div>
              <Badge className="bg-primary/10 text-primary text-xs">{t.passingScore}% босго</Badge>
            </div>
          </Card>
        ))}
      </div>
    )
  }

  if (showResult) {
    const pct = Math.round((score / questions.length) * 100)
    const passed = pct >= (activeTest?.passingScore ?? 80)
    return (
      <Card className="p-6 text-center">
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 ${passed ? "bg-emerald-500/10" : "bg-destructive/10"}`}>
          <Trophy className={`w-8 h-8 ${passed ? "text-emerald-600" : "text-destructive"}`} />
        </div>
        <h3 className="text-xl font-bold text-foreground mb-1">{passed ? "Тэнцлээ!" : "Дахин оролдоно уу"}</h3>
        <p className="text-sm text-muted-foreground mb-1">
          <span className="font-bold text-foreground">{questions.length}</span>-с
          <span className="font-bold text-primary"> {score}</span> оноо ({pct}%)
        </p>
        <p className="text-xs text-muted-foreground mb-5">Тэнцэх босго: {activeTest?.passingScore ?? 80}%</p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="flex-1 gap-1.5" onClick={onReset}>
            <RotateCcw className="w-3.5 h-3.5" />
            Дахин
          </Button>
          <Button size="sm" className="flex-1" onClick={onFinish}>
            Дуусгах
          </Button>
        </div>
      </Card>
    )
  }

  const q = questions[currentQuestion]
  if (!q) return null

  return (
    <Card className="p-5 overflow-hidden">
      {/* Progress bar */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs text-muted-foreground bg-muted/70 px-2 py-1 rounded">
          {currentQuestion + 1} / {questions.length}
        </span>
        <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded">
          Оноо: {score}
        </span>
      </div>
      <div className="flex gap-1 mb-4">
        {questions.map((_, idx) => (
          <div
            key={idx}
            className={`h-1 flex-1 rounded-full transition-all ${
              idx < currentQuestion ? "bg-primary" : idx === currentQuestion ? "bg-primary/50" : "bg-muted"
            }`}
          />
        ))}
      </div>

      {/* Question image */}
      {q.imageUrl && (
        <div className="rounded-xl overflow-hidden border border-border mb-4 h-44 bg-muted">
          <img src={q.imageUrl} alt="question" className="w-full h-full object-cover" />
        </div>
      )}

      {/* Question text */}
      <h3 className="text-sm font-semibold text-foreground mb-4 leading-relaxed">{q.question}</h3>

      {/* Options */}
      <div className="space-y-2">
        {q.options.map((option, index) => {
          const isSelected = selectedAnswer === index
          const isCorrect = index === q.correct
          const showCorrect = selectedAnswer !== null && isCorrect
          const showWrong = isSelected && !isCorrect

          return (
            <button
              key={index}
              onClick={() => selectedAnswer === null && onAnswer(index)}
              disabled={selectedAnswer !== null}
              className={`w-full p-3 rounded-xl text-left transition-all text-sm border ${
                showCorrect
                  ? "bg-emerald-500/10 border-emerald-500 text-emerald-700"
                  : showWrong
                    ? "bg-destructive/10 border-destructive text-destructive"
                    : isSelected
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card border-border hover:border-primary/40 hover:bg-muted/30"
              }`}
            >
              <span className="font-semibold mr-2 text-xs opacity-70">{String.fromCharCode(65 + index)}</span>
              {option}
              {showCorrect && <CheckCircle className="w-4 h-4 inline ml-2 text-emerald-600" />}
            </button>
          )
        })}
      </div>

      {/* Explanation */}
      {showExplanation && q.explanation && (
        <div className="mt-4 p-3 bg-primary/5 border border-primary/15 rounded-xl">
          <p className="text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">Тайлбар: </span>
            {q.explanation}
          </p>
          <Button
            size="sm"
            className="w-full mt-3 h-8 text-xs"
            onClick={onAdvance}
          >
            {currentQuestion < questions.length - 1 ? "Дараагийн асуулт →" : "Үр дүн харах"}
          </Button>
        </div>
      )}
    </Card>
  )
}
