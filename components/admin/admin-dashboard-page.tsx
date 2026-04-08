"use client"

import { TrendingUp, TrendingDown, Users, UserCheck, BookOpen, Clock, CheckCircle, DollarSign, GraduationCap, ArrowUpRight, BarChart3 } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useAdminDemo } from "./admin-demo-context"

interface AdminDashboardPageProps {
  onNavigate: (section: string) => void
}

export function AdminDashboardPage({ onNavigate }: AdminDashboardPageProps) {
  const { students, lessons, payments } = useAdminDemo()

  const recentLessons = lessons.slice(0, 4).map((lesson) => ({
    id: lesson.id,
    student: lesson.student,
    instructor: lesson.instructor,
    time: lesson.time,
    status: lesson.status,
    type: lesson.note || "Практик",
  }))

  const studentProgress = students.slice(0, 4).map((student) => ({
    name: student.name,
    avatar: student.avatar,
    progress: student.progress,
    status: student.examEligible ? "ready" : "in-progress",
    videos: `${student.videosCompleted}/${student.videosTotal}`,
    tests: `${student.testsCompleted}/${student.testsTotal}`,
    videosComplete: student.videosCompleted >= student.videosTotal,
    testsComplete: student.testsCompleted >= student.testsTotal,
  }))

  const paidTotal = payments.filter(p => p.status === "paid").reduce((sum, p) => sum + p.amount, 0)
  const partialTotal = payments.filter(p => p.status === "partial").reduce((sum, p) => sum + p.amount, 0)
  const unpaidTotal = payments.filter(p => p.status === "unpaid").reduce((sum, p) => sum + p.amount, 0)
  const grandTotal = paidTotal + partialTotal + unpaidTotal

  const paymentSummary = [
    { type: "Төлсөн", amount: `${paidTotal.toLocaleString()}₮`, count: payments.filter(p => p.status === "paid").length },
    { type: "Хагас төлсөн", amount: `${partialTotal.toLocaleString()}₮`, count: payments.filter(p => p.status === "partial").length },
    { type: "Төлөөгүй", amount: `${unpaidTotal.toLocaleString()}₮`, count: payments.filter(p => p.status === "unpaid").length },
  ]

  const stats = [
    { label: "Нийт сурагч", value: "342", icon: Users, color: "bg-blue-500/10 text-blue-600", trend: "+12%", up: true },
    { label: "Идэвхтэй багш", value: "28", icon: UserCheck, color: "bg-emerald-500/10 text-emerald-600", trend: "+3%", up: true },
    { label: "Идэвхтэй сургалт", value: "12", icon: BookOpen, color: "bg-violet-500/10 text-violet-600", trend: "0%", up: true },
    { label: "Өнөөдрийн хичээл", value: "16", icon: Clock, color: "bg-amber-500/10 text-amber-600", trend: "+8%", up: true },
    { label: "Шалгалтад бэлэн", value: "87", icon: GraduationCap, color: "bg-teal-500/10 text-teal-600", trend: "+18%", up: true },
    { label: "Сарын орлого", value: "$48,950", icon: DollarSign, color: "bg-rose-500/10 text-rose-600", trend: "+24%", up: true },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground tracking-tight">Хянах самбар</h1>
          <p className="text-muted-foreground mt-1">Тавтай морил. Жолооны сургалтын төвийн ерөнхий тойм энд байна.</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-200 px-3 py-1.5">
            <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse" />
            Шууд өгөгдөл
          </Badge>
        </div>
      </div>

      {/* Key Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          const targetSection =
            stat.label === "Нийт сурагч" ? "students" :
            stat.label === "Идэвхтэй багш" ? "instructors" :
            stat.label === "Идэвхтэй сургалт" ? "courses" :
            stat.label === "Өнөөдрийн хичээл" ? "lessons" :
            stat.label === "Шалгалтад бэлэн" ? "final-exams" :
            "payments"
          return (
            <Card key={stat.label} className="p-5 hover:shadow-lg transition-all hover:border-primary/20 group cursor-pointer" onClick={() => onNavigate(targetSection)}>
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className={`flex items-center gap-1 text-xs font-medium ${stat.up ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {stat.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {stat.trend}
                </div>
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Lessons */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-semibold text-foreground">Өнөөдрийн хичээлүүд</h2>
            <button className="text-primary text-sm font-medium flex items-center gap-1 hover:underline" onClick={() => onNavigate("lessons")}>
              Бүгдийг харах <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-3">
            {recentLessons.map((lesson) => (
              <div key={lesson.id} className="flex items-center justify-between p-4 bg-muted/30 hover:bg-muted/50 rounded-xl transition-colors">
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
                      {lesson.student.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-foreground text-sm">{lesson.student}</p>
                    <p className="text-xs text-muted-foreground">{lesson.instructor} &bull; {lesson.time}</p>
                  </div>
                </div>
                <Badge className={
                  lesson.status === "completed" ? "bg-emerald-500/10 text-emerald-600 border-emerald-200" :
                  lesson.status === "cancelled" ? "bg-rose-500/10 text-rose-600 border-rose-200" :
                  "bg-slate-500/10 text-slate-600 border-slate-200"
                }>
                  {lesson.status === "completed" ? "Дууссан" : lesson.status === "cancelled" ? "Цуцлагдсан" : "Товлогдсон"}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* Payment Summary */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-semibold text-foreground">Орлогын тойм</h2>
            <BarChart3 className="w-5 h-5 text-muted-foreground" />
          </div>
          <div className="space-y-4">
            {paymentSummary.map((payment, index) => {
              const amounts = [paidTotal, partialTotal, unpaidTotal]
              const pct = grandTotal > 0 ? Math.round((amounts[index] / grandTotal) * 100) : 0
              return (
                <div key={payment.type} className="p-3 rounded-lg bg-muted/30">
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">{payment.type}</span>
                    <span className="text-sm font-bold text-foreground">{payment.amount}</span>
                  </div>
                  <Progress value={pct} className="h-1.5 mb-1" />
                  <p className="text-xs text-muted-foreground">{payment.count} гүйлгээ</p>
                </div>
              )
            })}
          </div>
        </Card>
      </div>

      {/* Student Progress Tracking */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-foreground">Сурагчдын шалгалтын бэлэн байдал</h2>
          <button className="text-primary text-sm font-medium flex items-center gap-1 hover:underline" onClick={() => onNavigate("students")}>
            Бүгдийг харах <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {studentProgress.map((student) => (
            <div key={student.name} className="border border-border rounded-xl p-4 hover:border-primary/30 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={student.avatar} />
                    <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
                      {student.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-foreground text-sm">{student.name}</p>
                    <Badge className={student.status === "ready" ? "bg-emerald-500/10 text-emerald-600 border-emerald-200 text-xs mt-0.5" : "bg-blue-500/10 text-blue-600 border-blue-200 text-xs mt-0.5"}>
                      {student.status === "ready" ? "Шалгалтад бэлэн" : "Явц дунд"}
                    </Badge>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xl font-bold text-primary">{student.progress}%</span>
                </div>
              </div>
              <Progress value={student.progress} className="mb-2 h-2" />
              <div className="flex gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <CheckCircle className={`w-3 h-3 ${student.videosComplete ? 'text-emerald-500' : 'text-muted-foreground'}`} />
                  Видео: {student.videos}
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle className={`w-3 h-3 ${student.testsComplete ? 'text-emerald-500' : 'text-muted-foreground'}`} />
                  Тест: {student.tests}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Final Exam Eligibility */}
      <Card className="p-6 bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
        <div className="flex items-start justify-between mb-5">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Төгсөх шалгалтын эрх</h2>
            <p className="text-sm text-muted-foreground mt-1 max-w-xl">
              Сурагчид жолооны сургалтын төвд төгсөх шалгалт өгөхийн өмнө бүх видео болон онолын тестээ дуусгасан байх ёстой.
            </p>
          </div>
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-2" onClick={() => onNavigate("final-exams")}>
            <GraduationCap className="w-4 h-4" />
            Шалгалт товлох
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 bg-emerald-500/10 border border-emerald-200 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
              <p className="font-medium text-emerald-900 text-sm">Төгсөх шалгалтад эрхтэй</p>
            </div>
            <p className="text-3xl font-bold text-emerald-600">87</p>
            <p className="text-xs text-emerald-700 mt-1">Товлоход бэлэн</p>
          </div>
          <div className="p-5 bg-amber-500/10 border border-amber-200 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-5 h-5 text-amber-600" />
              <p className="font-medium text-amber-900 text-sm">Дутуу шаардлага</p>
            </div>
            <p className="text-3xl font-bold text-amber-600">255</p>
            <p className="text-xs text-amber-700 mt-1">Сургалтын агуулгаа дуусгаж байна</p>
          </div>
          <div className="p-5 bg-blue-500/10 border border-blue-200 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <GraduationCap className="w-5 h-5 text-blue-600" />
              <p className="font-medium text-blue-900 text-sm">Товлогдсон шалгалт</p>
            </div>
            <p className="text-3xl font-bold text-blue-600">24</p>
            <p className="text-xs text-blue-700 mt-1">Энэ 7 хоногт</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
