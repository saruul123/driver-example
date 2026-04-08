"use client"

import { BarChart3, BookOpen, Calendar, CreditCard, Users } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useAdminDemo } from "./admin-demo-context"

interface AdminReportsPageProps {
  onNavigate: (section: string) => void
}

export function AdminReportsPage({ onNavigate }: AdminReportsPageProps) {
  const { students, lessons, tests, payments, finalExams } = useAdminDemo()

  const readyCount = students.filter((student) => student.examEligible).length
  const scheduledLessons = lessons.filter((lesson) => lesson.status === "scheduled").length
  const monthlyRevenue = payments.filter((payment) => payment.status !== "unpaid").reduce((sum, payment) => sum + payment.amount, 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Тайлан</h1>
        <p className="text-muted-foreground">Танилцуулгад харуулах гол KPI болон action-oriented тайлангууд.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <Card className="p-5">
          <Users className="w-6 h-6 text-primary mb-3" />
          <p className="text-sm text-muted-foreground">Шалгалтад бэлэн сурагч</p>
          <p className="text-3xl font-bold text-foreground mt-2">{readyCount}</p>
        </Card>
        <Card className="p-5">
          <Calendar className="w-6 h-6 text-primary mb-3" />
          <p className="text-sm text-muted-foreground">Товлогдсон хичээл</p>
          <p className="text-3xl font-bold text-foreground mt-2">{scheduledLessons}</p>
        </Card>
        <Card className="p-5">
          <BookOpen className="w-6 h-6 text-primary mb-3" />
          <p className="text-sm text-muted-foreground">Идэвхтэй тест</p>
          <p className="text-3xl font-bold text-foreground mt-2">{tests.filter((test) => test.status === "published").length}</p>
        </Card>
        <Card className="p-5">
          <CreditCard className="w-6 h-6 text-primary mb-3" />
          <p className="text-sm text-muted-foreground">Бүртгэсэн орлого</p>
          <p className="text-3xl font-bold text-foreground mt-2">{monthlyRevenue.toLocaleString()}</p>
        </Card>
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Удирдлагын shortcut</h2>
            <p className="text-sm text-muted-foreground">Demo үеэр шууд action руу үсрэх товчлуурууд.</p>
          </div>
          <BarChart3 className="w-5 h-5 text-muted-foreground" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button variant="outline" className="justify-start" onClick={() => onNavigate("final-exams")}>
            Шалгалтын товлол руу очих ({finalExams.filter((exam) => exam.examStatus === "scheduled").length})
          </Button>
          <Button variant="outline" className="justify-start" onClick={() => onNavigate("students")}>
            Сурагчийн ахиц харах ({students.length})
          </Button>
          <Button variant="outline" className="justify-start" onClick={() => onNavigate("payments")}>
            Төлбөр шалгах ({payments.length})
          </Button>
        </div>
      </Card>
    </div>
  )
}
