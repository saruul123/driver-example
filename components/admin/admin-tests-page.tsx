"use client"

import { useState } from "react"
import { Clipboard, ChevronDown, ChevronUp, Image, Plus, CheckCircle2 } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useAdminDemo, type QuizQuestion } from "./admin-demo-context"

const MODULE_OPTIONS = ["Модуль 1", "Модуль 2", "Модуль 3", "Модуль 4", "Модуль 5", "Финал"]

const initialTestForm = {
  title: "",
  module: "Модуль 1",
  questionCount: "20",
  passingScore: "80",
  attempts: "0",
  status: "published" as const,
}

const initialQuestionForm = {
  question: "",
  imageUrl: "",
  options: ["", "", "", ""],
  correct: 0,
  explanation: "",
}

export function AdminTestsPage() {
  const { tests, addTest, addQuestionToTest } = useAdminDemo()
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [addQuestionFor, setAddQuestionFor] = useState<string | null>(null)
  const [expandedTest, setExpandedTest] = useState<string | null>(null)
  const [testForm, setTestForm] = useState(initialTestForm)
  const [qForm, setQForm] = useState(initialQuestionForm)

  const totalQuestions = tests.reduce((sum, t) => sum + (t.questions?.length ?? 0), 0)
  const withImages = tests.reduce((sum, t) => sum + (t.questions?.filter((q) => q.imageUrl).length ?? 0), 0)

  const handleCreateTest = () => {
    addTest({
      title: testForm.title,
      module: testForm.module,
      questionCount: Number(testForm.questionCount),
      passingScore: Number(testForm.passingScore),
      attempts: Number(testForm.attempts),
      status: testForm.status,
      questions: [],
    })
    setTestForm(initialTestForm)
    setIsCreateOpen(false)
  }

  const handleAddQuestion = () => {
    if (!addQuestionFor) return
    addQuestionToTest(addQuestionFor, {
      question: qForm.question,
      imageUrl: qForm.imageUrl || undefined,
      options: qForm.options,
      correct: qForm.correct,
      explanation: qForm.explanation || undefined,
    })
    setQForm(initialQuestionForm)
    setAddQuestionFor(null)
  }

  const canSubmitQuestion =
    qForm.question.trim() !== "" &&
    qForm.options.every((o) => o.trim() !== "")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Тест ба сорил</h1>
          <p className="text-muted-foreground mt-1">Онолын шалгалтын асуулт, зураг, хариулт, тайлбарыг удирдана.</p>
        </div>
        <Button onClick={() => setIsCreateOpen(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Тест үүсгэх
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Нийт тест", value: tests.length, color: "bg-primary/10 text-primary" },
          { label: "Нийтлэгдсэн", value: tests.filter((t) => t.status === "published").length, color: "bg-emerald-500/10 text-emerald-600" },
          { label: "Нийт асуулт", value: totalQuestions, color: "bg-violet-500/10 text-violet-600" },
          { label: "Зурагтай асуулт", value: withImages, color: "bg-blue-500/10 text-blue-600" },
        ].map((stat) => (
          <Card key={stat.label} className="p-4 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center font-bold text-lg`}>
              {stat.value}
            </div>
            <p className="text-sm text-muted-foreground leading-tight">{stat.label}</p>
          </Card>
        ))}
      </div>

      {/* Test list */}
      <div className="space-y-4">
        {tests.map((test) => {
          const isExpanded = expandedTest === test.id
          const questions = test.questions ?? []

          return (
            <Card key={test.id} className="overflow-hidden">
              {/* Test header */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                      <Clipboard className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{test.title}</h3>
                      <p className="text-sm text-muted-foreground">{test.module}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={test.status === "published" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}>
                      {test.status === "published" ? "Идэвхтэй" : "Ноорог"}
                    </Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="gap-1 text-muted-foreground"
                      onClick={() => setExpandedTest(isExpanded ? null : test.id)}
                    >
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      {questions.length} асуулт
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mt-4">
                  <Card className="p-3 bg-muted/40">
                    <p className="text-xs text-muted-foreground">Нийт асуулт</p>
                    <p className="font-semibold text-foreground">{test.questionCount}</p>
                  </Card>
                  <Card className="p-3 bg-muted/40">
                    <p className="text-xs text-muted-foreground">Тэнцэх босго</p>
                    <p className="font-semibold text-foreground">{test.passingScore}%</p>
                  </Card>
                  <Card className="p-3 bg-muted/40">
                    <p className="text-xs text-muted-foreground">Нийт оролт</p>
                    <p className="font-semibold text-foreground">{test.attempts}</p>
                  </Card>
                </div>
              </div>

              {/* Expanded questions */}
              {isExpanded && (
                <div className="border-t border-border">
                  {questions.length > 0 ? (
                    <div className="divide-y divide-border">
                      {questions.map((q, idx) => (
                        <QuestionRow key={q.id} question={q} index={idx} />
                      ))}
                    </div>
                  ) : (
                    <div className="p-6 text-center text-sm text-muted-foreground">
                      Асуулт байхгүй байна. Доорх товчоор нэмнэ үү.
                    </div>
                  )}
                  <div className="p-4 bg-muted/20">
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2"
                      onClick={() => { setAddQuestionFor(test.id); setQForm(initialQuestionForm) }}
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Асуулт нэмэх
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          )
        })}
      </div>

      {/* Create test dialog */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Шинэ тест үүсгэх</DialogTitle>
            <DialogDescription>Тестийн нэр, модуль, асуултын тоо, тэнцэх босгыг оруулна.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <Input
              placeholder="Тестийн нэр"
              value={testForm.title}
              onChange={(e) => setTestForm((c) => ({ ...c, title: e.target.value }))}
            />
            <select
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
              value={testForm.module}
              onChange={(e) => setTestForm((c) => ({ ...c, module: e.target.value }))}
            >
              {MODULE_OPTIONS.map((m) => <option key={m} value={m}>{m}</option>)}
            </select>
            <div className="grid grid-cols-2 gap-3">
              <Input
                type="number"
                placeholder="Асуултын тоо"
                value={testForm.questionCount}
                onChange={(e) => setTestForm((c) => ({ ...c, questionCount: e.target.value }))}
              />
              <Input
                type="number"
                placeholder="Тэнцэх босго (%)"
                value={testForm.passingScore}
                onChange={(e) => setTestForm((c) => ({ ...c, passingScore: e.target.value }))}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Болих</Button>
            <Button onClick={handleCreateTest} disabled={!testForm.title}>Үүсгэх</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add question dialog */}
      <Dialog open={addQuestionFor !== null} onOpenChange={(open) => !open && setAddQuestionFor(null)}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Асуулт нэмэх</DialogTitle>
            <DialogDescription>Асуултын текст, сонголтууд, зөв хариулт оруулна. Зураг заавал биш.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <textarea
              placeholder="Асуултын текст"
              value={qForm.question}
              onChange={(e) => setQForm((c) => ({ ...c, question: e.target.value }))}
              className="min-h-[80px] rounded-md border border-input bg-background px-3 py-2 text-sm resize-none"
            />

            {/* Image URL */}
            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                <Image className="w-3.5 h-3.5" />
                Зураг URL (заавал биш)
              </label>
              <Input
                placeholder="https://..."
                value={qForm.imageUrl}
                onChange={(e) => setQForm((c) => ({ ...c, imageUrl: e.target.value }))}
              />
              {qForm.imageUrl && (
                <div className="mt-2 rounded-lg overflow-hidden border border-border h-36 bg-muted">
                  <img
                    src={qForm.imageUrl}
                    alt="preview"
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = "none" }}
                  />
                </div>
              )}
            </div>

            {/* Options */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">Сонголтууд (зөв хариултыг сонгоно)</label>
              {qForm.options.map((opt, i) => (
                <div key={i} className="flex items-center gap-2">
                  <button
                    onClick={() => setQForm((c) => ({ ...c, correct: i }))}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                      qForm.correct === i
                        ? "border-primary bg-primary"
                        : "border-muted-foreground/30 hover:border-primary/50"
                    }`}
                  >
                    {qForm.correct === i && <CheckCircle2 className="w-4 h-4 text-primary-foreground" />}
                  </button>
                  <Input
                    placeholder={`${String.fromCharCode(65 + i)} сонголт`}
                    value={opt}
                    onChange={(e) => setQForm((c) => {
                      const opts = [...c.options]
                      opts[i] = e.target.value
                      return { ...c, options: opts }
                    })}
                  />
                </div>
              ))}
            </div>

            {/* Explanation */}
            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground">Тайлбар (заавал биш)</label>
              <textarea
                placeholder="Зөв хариултын тайлбар..."
                value={qForm.explanation}
                onChange={(e) => setQForm((c) => ({ ...c, explanation: e.target.value }))}
                className="w-full min-h-[64px] rounded-md border border-input bg-background px-3 py-2 text-sm resize-none"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddQuestionFor(null)}>Болих</Button>
            <Button onClick={handleAddQuestion} disabled={!canSubmitQuestion}>Нэмэх</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function QuestionRow({ question, index }: { question: QuizQuestion; index: number }) {
  const [expanded, setExpanded] = useState(false)
  const letters = ["A", "B", "C", "D"]

  return (
    <div className="p-4 hover:bg-muted/20 transition-colors">
      <div className="flex items-start gap-3">
        <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
          {index + 1}
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm font-medium text-foreground">{question.question}</p>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              {question.imageUrl && (
                <Badge className="bg-blue-500/10 text-blue-600 border-blue-200 text-[10px] gap-1">
                  <Image className="w-3 h-3" />
                  Зураг
                </Badge>
              )}
              <button
                onClick={() => setExpanded(!expanded)}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                {expanded ? "Хаах" : "Харах"}
              </button>
            </div>
          </div>

          {expanded && (
            <div className="mt-3 space-y-2">
              {question.imageUrl && (
                <div className="rounded-lg overflow-hidden border border-border h-40 bg-muted mb-3">
                  <img src={question.imageUrl} alt="question" className="w-full h-full object-cover" />
                </div>
              )}
              {question.options.map((opt, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
                    i === question.correct
                      ? "bg-emerald-500/10 text-emerald-800 border border-emerald-200"
                      : "bg-muted/40 text-muted-foreground"
                  }`}
                >
                  <span className="font-semibold text-xs">{letters[i]}</span>
                  <span>{opt}</span>
                  {i === question.correct && <CheckCircle2 className="w-4 h-4 text-emerald-600 ml-auto" />}
                </div>
              ))}
              {question.explanation && (
                <div className="mt-2 px-3 py-2 bg-primary/5 border border-primary/10 rounded-lg text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">Тайлбар: </span>
                  {question.explanation}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
