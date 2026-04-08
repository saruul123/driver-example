"use client"

import { useState } from "react"
import { Check, Clock, MapPin, QrCode, X, ShieldCheck, Car } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { useAdminDemo } from "@/components/admin/admin-demo-context"
import { generateStartCode, generateEndCode } from "@/lib/lesson-codes"

type TabType = "upcoming" | "completed" | "cancelled"

interface LessonsScreenProps {
  onNavigate: (tab: string) => void
  onNotify: (message: string) => void
}

interface CodeModal {
  lessonId: string
  type: "start" | "end"
  instructor: string
  date: string
  time: string
}

export function LessonsScreen({ onNavigate, onNotify }: LessonsScreenProps) {
  const [activeTab, setActiveTab] = useState<TabType>("upcoming")
  const [codeModal, setCodeModal] = useState<CodeModal | null>(null)
  const { students, lessons, instructors } = useAdminDemo()

  const currentStudent = students.find((s) => s.status === "active") ?? students[0]

  const lessonRows = lessons
    .filter((l) => l.student === currentStudent?.name)
    .map((l) => ({
      id: l.id,
      instructor: l.instructor,
      avatar: instructors.find((i) => i.name === l.instructor)?.avatar,
      date: l.date,
      time: l.time,
      location: l.branch,
      rawStatus: l.status,
      status: (l.status === "scheduled" || l.status === "in_progress" ? "upcoming" : l.status) as TabType,
      type: l.note || "Практик хичээл",
    }))

  const tabs = [
    { id: "upcoming" as const, label: "Ирэх", count: lessonRows.filter((l) => l.status === "upcoming").length },
    { id: "completed" as const, label: "Дууссан", count: lessonRows.filter((l) => l.status === "completed").length },
    { id: "cancelled" as const, label: "Цуцлагдсан", count: lessonRows.filter((l) => l.status === "cancelled").length },
  ]

  const filtered = lessonRows.filter((l) => l.status === activeTab)

  const code = codeModal
    ? codeModal.type === "start"
      ? generateStartCode(codeModal.lessonId)
      : generateEndCode(codeModal.lessonId)
    : null

  return (
    <div className="px-6 pb-32">
      <header className="py-4">
        <h1 className="text-2xl font-bold text-foreground">Миний хичээлүүд</h1>
        <p className="text-muted-foreground text-sm">Жолоодлогын цагаа удирдаарай</p>
      </header>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeTab === tab.id ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Lesson list */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground text-sm">Энэ ангилалд хичээл алга</p>
          </Card>
        ) : (
          filtered.map((lesson) => (
            <Card key={lesson.id} className="p-4">
              <div className="flex items-start gap-3 mb-3">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={lesson.avatar} />
                  <AvatarFallback>{lesson.instructor[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <h4 className="font-semibold text-foreground text-sm">{lesson.instructor}</h4>
                    <StatusBadge rawStatus={lesson.rawStatus} />
                  </div>
                  <p className="text-xs text-primary font-medium">{lesson.type}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 text-xs text-muted-foreground mb-3">
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{lesson.date} {lesson.time}</span>
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{lesson.location}</span>
              </div>

              {/* Action buttons */}
              {lesson.rawStatus === "scheduled" && (
                <button
                  onClick={() => setCodeModal({ lessonId: lesson.id, type: "start", instructor: lesson.instructor, date: lesson.date, time: lesson.time })}
                  className="w-full py-2.5 flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  <QrCode className="w-4 h-4" />
                  Эхлүүлэх код авах
                </button>
              )}

              {lesson.rawStatus === "in_progress" && (
                <button
                  onClick={() => setCodeModal({ lessonId: lesson.id, type: "end", instructor: lesson.instructor, date: lesson.date, time: lesson.time })}
                  className="w-full py-2.5 flex items-center justify-center gap-2 bg-emerald-600 text-white rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-colors"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Дуусгах код авах
                </button>
              )}

              {lesson.rawStatus === "cancelled" && (
                <button
                  onClick={() => onNavigate("book")}
                  className="w-full py-2.5 bg-secondary text-secondary-foreground rounded-xl text-sm font-medium hover:bg-secondary/80 transition-colors"
                >
                  Дахин захиалах
                </button>
              )}

              {lesson.rawStatus === "completed" && (
                <button
                  onClick={() => onNotify(`${lesson.instructor} багшийн хичээл амжилттай дууссан.`)}
                  className="w-full py-2.5 bg-emerald-50 text-emerald-700 rounded-xl text-sm font-medium hover:bg-emerald-100 transition-colors flex items-center justify-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  Тайлан харах
                </button>
              )}
            </Card>
          ))
        )}
      </div>

      {/* Code display modal */}
      <Dialog open={codeModal !== null} onOpenChange={(open) => !open && setCodeModal(null)}>
        <DialogContent className="max-w-sm mx-auto">
          <DialogHeader className="text-center">
            <div className={`w-14 h-14 rounded-2xl mx-auto mb-3 flex items-center justify-center ${codeModal?.type === "start" ? "bg-primary/10" : "bg-emerald-500/10"}`}>
              {codeModal?.type === "start" ? <Car className={`w-7 h-7 text-primary`} /> : <ShieldCheck className="w-7 h-7 text-emerald-600" />}
            </div>
            <DialogTitle className="text-lg">
              {codeModal?.type === "start" ? "Хичээл эхлүүлэх код" : "Хичээл дуусгах код"}
            </DialogTitle>
            <DialogDescription className="text-sm">
              Энэ кодыг <span className="font-semibold text-foreground">{codeModal?.instructor}</span> багшид өгнө үү
            </DialogDescription>
          </DialogHeader>

          {/* Big 4-digit code */}
          <div className="flex justify-center gap-3 my-6">
            {code?.split("").map((digit, i) => (
              <div
                key={i}
                className={`w-14 h-16 rounded-2xl flex items-center justify-center text-3xl font-bold shadow-sm border-2 ${
                  codeModal?.type === "start"
                    ? "border-primary/30 bg-primary/5 text-primary"
                    : "border-emerald-500/30 bg-emerald-500/5 text-emerald-700"
                }`}
              >
                {digit}
              </div>
            ))}
          </div>

          <div className="text-center text-xs text-muted-foreground bg-muted/50 rounded-xl p-3 mb-4">
            <p className="font-medium text-foreground mb-0.5">{codeModal?.date} · {codeModal?.time}</p>
            <p>Код нэг удаа ашиглагдана. Багш руу дамжуулна уу.</p>
          </div>

          <Button variant="outline" className="w-full" onClick={() => setCodeModal(null)}>
            <X className="w-4 h-4 mr-2" />
            Хаах
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function StatusBadge({ rawStatus }: { rawStatus: string }) {
  if (rawStatus === "scheduled")
    return <Badge className="bg-blue-500/10 text-blue-600 border-blue-200 text-[10px]">Товлогдсон</Badge>
  if (rawStatus === "in_progress")
    return (
      <Badge className="bg-amber-500/10 text-amber-700 border-amber-200 text-[10px] gap-1">
        <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse" />
        Явж байна
      </Badge>
    )
  if (rawStatus === "completed")
    return <Badge className="bg-emerald-500/10 text-emerald-700 border-emerald-200 text-[10px] gap-1"><Check className="w-3 h-3" />Дууссан</Badge>
  return <Badge variant="destructive" className="bg-destructive/10 text-destructive text-[10px] gap-1"><X className="w-3 h-3" />Цуцлагдсан</Badge>
}
