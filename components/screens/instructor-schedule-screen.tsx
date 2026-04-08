"use client"

import { useRef, useState } from "react"
import { Clock, MapPin, Phone, ChevronLeft, ChevronRight, CheckCircle, AlertCircle, QrCode, BookOpen, Car, ShieldCheck, X } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { useAdminDemo } from "@/components/admin/admin-demo-context"
import { generateStartCode, generateEndCode, generateTheoryCode } from "@/lib/lesson-codes"

interface InstructorScheduleScreenProps {
  onNavigate: (tab: string) => void
  onNotify: (message: string) => void
}

type OTPAction = {
  lessonId: string
  student: string
  type: "start" | "end"
}

export function InstructorScheduleScreen({ onNavigate, onNotify }: InstructorScheduleScreenProps) {
  const { instructors, lessons, students, updateLessonStatus } = useAdminDemo()
  const currentInstructor = instructors.find((i) => i.status === "active") ?? instructors[0]
  const studentMap = new Map(students.map((s) => [s.name, s]))
  const instructorLessons = lessons.filter((l) => l.instructor === currentInstructor?.name)

  const uniqueDates = Array.from(new Set(instructorLessons.map((l) => l.date))).slice(0, 2)
  const dateLabels: ("Өнөөдөр" | "Маргааш")[] = uniqueDates.map((_, i) => i === 0 ? "Өнөөдөр" : "Маргааш")
  const [selectedDate, setSelectedDate] = useState<"Өнөөдөр" | "Маргааш">(dateLabels[0] ?? "Өнөөдөр")

  const [otpAction, setOtpAction] = useState<OTPAction | null>(null)
  const [otpError, setOtpError] = useState(false)
  const [otpSuccess, setOtpSuccess] = useState(false)
  const [showTheoryAttendance, setShowTheoryAttendance] = useState(false)
  const [theoryOtp, setTheoryOtp] = useState("")
  const [theoryResult, setTheoryResult] = useState<{ name: string; id: string } | null>(null)
  const [theoryError, setTheoryError] = useState(false)

  const dateIndex = Math.max(0, dateLabels.indexOf(selectedDate))
  const lessonsForDate = instructorLessons
    .filter((l) => l.date === (uniqueDates[dateIndex] ?? uniqueDates[0]))
    .map((l) => ({
      id: l.id,
      student: l.student,
      avatar: studentMap.get(l.student)?.avatar,
      phone: studentMap.get(l.student)?.phone ?? "9999 9999",
      time: l.time,
      location: l.branch,
      status: l.status,
      type: l.note || "Практик",
    }))

  /* ── OTP confirm ── */
  const handleOtpConfirm = (enteredCode: string) => {
    if (!otpAction) return
    const expected = otpAction.type === "start"
      ? generateStartCode(otpAction.lessonId)
      : generateEndCode(otpAction.lessonId)

    if (enteredCode === expected) {
      setOtpError(false)
      setOtpSuccess(true)
      const newStatus = otpAction.type === "start" ? "in_progress" : "completed"
      updateLessonStatus(otpAction.lessonId, newStatus)
      setTimeout(() => {
        setOtpAction(null)
        setOtpSuccess(false)
        if (otpAction.type === "end") {
          onNotify(`${otpAction.student}-ийн хичээл дууслаа. Тайлан илгээхдээ Reports руу орно уу.`)
        }
      }, 1200)
    } else {
      setOtpError(true)
      setTimeout(() => setOtpError(false), 800)
    }
  }

  /* ── Theory attendance confirm ── */
  const handleTheoryConfirm = () => {
    const match = students.find((s) => generateTheoryCode(s.id) === theoryOtp)
    if (match) {
      setTheoryResult({ name: match.name, id: match.id })
      setTheoryError(false)
      onNotify(`${match.name}-ийн бичгийн ирц бүртгэгдлээ.`)
    } else {
      setTheoryError(true)
      setTheoryResult(null)
      setTimeout(() => setTheoryError(false), 800)
    }
  }

  return (
    <div className="px-6 pb-32">
      <header className="py-4">
        <h1 className="text-2xl font-bold text-foreground">Хуваарь</h1>
      </header>

      {/* Date selector */}
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
        <button className="p-2 hover:bg-secondary rounded-lg transition-colors" onClick={() => setSelectedDate("Өнөөдөр")}>
          <ChevronLeft className="w-5 h-5" />
        </button>
        {(["Өнөөдөр", "Маргааш"] as const).map((date) => (
          <button
            key={date}
            onClick={() => setSelectedDate(date)}
            className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
              selectedDate === date ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground hover:bg-secondary/80"
            }`}
          >
            {date}
          </button>
        ))}
        <button className="p-2 hover:bg-secondary rounded-lg transition-colors ml-auto" onClick={() => setSelectedDate("Маргааш")}>
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <Card className="p-3 text-center">
          <p className="text-2xl font-bold text-primary">{lessonsForDate.length}</p>
          <p className="text-xs text-muted-foreground">Нийт</p>
        </Card>
        <Card className="p-3 text-center">
          <p className="text-2xl font-bold text-amber-600">{lessonsForDate.filter((l) => l.status === "in_progress").length}</p>
          <p className="text-xs text-muted-foreground">Явж байна</p>
        </Card>
        <Card className="p-3 text-center">
          <p className="text-2xl font-bold text-emerald-600">{lessonsForDate.filter((l) => l.status === "completed").length}</p>
          <p className="text-xs text-muted-foreground">Дууссан</p>
        </Card>
      </div>

      {/* Lesson cards */}
      <div className="space-y-4 mb-6">
        {lessonsForDate.map((lesson) => (
          <Card key={lesson.id} className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <Avatar className="w-12 h-12">
                <AvatarImage src={lesson.avatar} />
                <AvatarFallback>ST</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <h4 className="font-semibold text-foreground text-sm">{lesson.student}</h4>
                  <InstructorStatusBadge status={lesson.status} />
                </div>
                <p className="text-xs text-muted-foreground">{lesson.type}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 text-xs text-muted-foreground mb-3">
              <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" />{lesson.phone}</span>
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{lesson.time}</span>
              <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{lesson.location}</span>
            </div>

            {lesson.status === "scheduled" && (
              <button
                onClick={() => { setOtpAction({ lessonId: lesson.id, student: lesson.student, type: "start" }); setOtpError(false); setOtpSuccess(false) }}
                className="w-full py-2.5 flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors"
              >
                <QrCode className="w-4 h-4" />
                Эхлүүлэх — Код оруулах
              </button>
            )}

            {lesson.status === "in_progress" && (
              <button
                onClick={() => { setOtpAction({ lessonId: lesson.id, student: lesson.student, type: "end" }); setOtpError(false); setOtpSuccess(false) }}
                className="w-full py-2.5 flex items-center justify-center gap-2 bg-emerald-600 text-white rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-colors"
              >
                <ShieldCheck className="w-4 h-4" />
                Дуусгах — Код оруулах
              </button>
            )}

            {lesson.status === "completed" && (
              <button
                onClick={() => onNavigate("reports")}
                className="w-full py-2.5 bg-emerald-50 text-emerald-700 rounded-xl text-sm font-medium flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-4 h-4" />
                Тайлан илгээх
              </button>
            )}
          </Card>
        ))}

        {lessonsForDate.length === 0 && (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground text-sm">Энэ өдөр хичээл байхгүй</p>
          </Card>
        )}
      </div>

      {/* Theory attendance section */}
      <Card className="p-4 border-accent/20 bg-accent/5">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground text-sm">Бичгийн ирц бүртгэх</h3>
            <p className="text-xs text-muted-foreground">Сурагчийн 4 оронтой кодоор ирц бүртгэнэ</p>
          </div>
        </div>
        <button
          onClick={() => { setShowTheoryAttendance(true); setTheoryOtp(""); setTheoryResult(null); setTheoryError(false) }}
          className="w-full py-2.5 flex items-center justify-center gap-2 bg-accent text-accent-foreground rounded-xl text-sm font-semibold hover:bg-accent/90 transition-colors"
        >
          <QrCode className="w-4 h-4" />
          Ирцийн код оруулах
        </button>
      </Card>

      {/* OTP entry dialog for driving lessons */}
      <Dialog open={otpAction !== null} onOpenChange={(open) => !open && setOtpAction(null)}>
        <DialogContent className="max-w-sm mx-auto">
          <DialogHeader className="text-center">
            <div className={`w-14 h-14 rounded-2xl mx-auto mb-3 flex items-center justify-center ${otpAction?.type === "start" ? "bg-primary/10" : "bg-emerald-500/10"}`}>
              {otpAction?.type === "start" ? <Car className="w-7 h-7 text-primary" /> : <ShieldCheck className="w-7 h-7 text-emerald-600" />}
            </div>
            <DialogTitle>
              {otpAction?.type === "start" ? "Хичээл эхлүүлэх" : "Хичээл дуусгах"}
            </DialogTitle>
            <DialogDescription>
              <span className="font-semibold text-foreground">{otpAction?.student}</span>-ийн 4 оронтой кодыг оруулна уу
            </DialogDescription>
          </DialogHeader>

          <OTPBoxes
            onComplete={handleOtpConfirm}
            error={otpError}
            success={otpSuccess}
            accent={otpAction?.type === "end" ? "emerald" : "primary"}
          />

          {otpError && (
            <p className="text-center text-sm text-destructive font-medium">Буруу код. Дахин оруулна уу.</p>
          )}
          {otpSuccess && (
            <p className="text-center text-sm text-emerald-600 font-medium flex items-center justify-center gap-1.5">
              <CheckCircle className="w-4 h-4" />
              {otpAction?.type === "start" ? "Хичээл эхэллээ!" : "Хичээл дууслаа!"}
            </p>
          )}

          <Button variant="outline" className="w-full mt-2" onClick={() => setOtpAction(null)}>
            <X className="w-4 h-4 mr-2" />
            Болих
          </Button>
        </DialogContent>
      </Dialog>

      {/* Theory attendance dialog */}
      <Dialog open={showTheoryAttendance} onOpenChange={(open) => !open && setShowTheoryAttendance(false)}>
        <DialogContent className="max-w-sm mx-auto">
          <DialogHeader className="text-center">
            <div className="w-14 h-14 rounded-2xl mx-auto mb-3 bg-accent/10 flex items-center justify-center">
              <BookOpen className="w-7 h-7 text-accent" />
            </div>
            <DialogTitle>Бичгийн ирц бүртгэх</DialogTitle>
            <DialogDescription>Сурагчийн 4 оронтой ирцийн кодыг оруулна уу</DialogDescription>
          </DialogHeader>

          <OTPBoxes
            onComplete={(code) => setTheoryOtp(code)}
            error={theoryError}
            success={!!theoryResult}
            accent="accent"
            resetOnComplete={false}
          />

          {theoryError && (
            <p className="text-center text-sm text-destructive font-medium">Код таарсангүй. Шалгаад дахин оруулна уу.</p>
          )}

          {theoryResult && (
            <div className="bg-emerald-500/10 border border-emerald-200 rounded-xl p-3 text-center">
              <CheckCircle className="w-6 h-6 text-emerald-600 mx-auto mb-1" />
              <p className="font-semibold text-emerald-800 text-sm">{theoryResult.name}</p>
              <p className="text-xs text-emerald-600 mt-0.5">Ирц амжилттай бүртгэгдлээ</p>
            </div>
          )}

          <div className="flex gap-2 mt-2">
            <Button variant="outline" className="flex-1" onClick={() => setShowTheoryAttendance(false)}>
              Хаах
            </Button>
            {!theoryResult && (
              <Button
                className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
                disabled={theoryOtp.length < 4}
                onClick={handleTheoryConfirm}
              >
                Баталгаажуулах
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

/* ─── 4-box OTP input ──────────────────────────────────────── */
function OTPBoxes({
  onComplete,
  error,
  success,
  accent = "primary",
  resetOnComplete = true,
}: {
  onComplete: (code: string) => void
  error: boolean
  success: boolean
  accent?: "primary" | "emerald" | "accent"
  resetOnComplete?: boolean
}) {
  const [digits, setDigits] = useState(["", "", "", ""])
  const refs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ]

  const accentClass = {
    primary: { border: "border-primary", bg: "bg-primary/5 text-primary", ring: "focus:ring-primary/30" },
    emerald: { border: "border-emerald-500", bg: "bg-emerald-500/5 text-emerald-700", ring: "focus:ring-emerald-500/30" },
    accent: { border: "border-accent", bg: "bg-accent/5 text-accent", ring: "focus:ring-accent/30" },
  }[accent]

  const handleChange = (i: number, val: string) => {
    const cleaned = val.replace(/\D/g, "").slice(-1)
    const next = [...digits]
    next[i] = cleaned
    setDigits(next)
    if (cleaned && i < 3) refs[i + 1].current?.focus()
    if (cleaned && i === 3) {
      const code = [...next].join("")
      if (resetOnComplete) {
        setTimeout(() => setDigits(["", "", "", ""]), 100)
      }
      onComplete(code)
    }
  }

  const handleKey = (i: number, key: string) => {
    if (key === "Backspace" && !digits[i] && i > 0) {
      refs[i - 1].current?.focus()
    }
  }

  const shakeClass = error ? "animate-bounce" : ""

  return (
    <div className={`flex justify-center gap-3 my-6 ${shakeClass}`}>
      {digits.map((d, i) => (
        <input
          key={i}
          ref={refs[i]}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={d}
          disabled={success}
          className={`w-14 h-16 text-center text-2xl font-bold rounded-2xl border-2 outline-none transition-all focus:ring-2 ${
            success
              ? "border-emerald-500 bg-emerald-500/10 text-emerald-700"
              : error
                ? "border-destructive bg-destructive/10 text-destructive"
                : d
                  ? `${accentClass.border} ${accentClass.bg}`
                  : "border-border bg-background text-foreground"
          } ${accentClass.ring}`}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKey(i, e.key)}
        />
      ))}
    </div>
  )
}

function InstructorStatusBadge({ status }: { status: string }) {
  if (status === "scheduled")
    return <Badge className="bg-blue-500/10 text-blue-600 border-blue-200 text-[10px]">Товлогдсон</Badge>
  if (status === "in_progress")
    return (
      <Badge className="bg-amber-500/10 text-amber-700 border-amber-200 text-[10px] gap-1">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
        Явж байна
      </Badge>
    )
  if (status === "completed")
    return <Badge className="bg-emerald-500/10 text-emerald-700 border-emerald-200 text-[10px] gap-1"><CheckCircle className="w-3 h-3" />Дууссан</Badge>
  return <Badge variant="outline" className="text-[10px]">Цуцлагдсан</Badge>
}
