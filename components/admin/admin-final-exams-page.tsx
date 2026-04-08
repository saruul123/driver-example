"use client"

import { useMemo, useState } from "react"
import { Plus, Filter, Eye, Calendar, MapPin, Clock, CheckCircle, AlertCircle } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useAdminDemo, type FinalExamRecord } from "./admin-demo-context"

export function AdminFinalExamsPage() {
  const { finalExams, addFinalExam } = useAdminDemo()
  const [search, setSearch] = useState("")
  const [showEligibleOnly, setShowEligibleOnly] = useState(false)
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [selectedExam, setSelectedExam] = useState<FinalExamRecord | null>(null)
  const [form, setForm] = useState({
    student: finalExams.find((exam) => exam.eligibilityStatus === "eligible")?.student ?? finalExams[0]?.student ?? "",
    scheduledDate: "",
    scheduledTime: "",
    classroom: "А танхим - Төв салбар",
  })

  const exams = useMemo(() => {
    return finalExams.filter((exam) => {
      const matchesSearch = exam.student.toLowerCase().includes(search.toLowerCase())
      const matchesEligibility = showEligibleOnly ? exam.eligibilityStatus === "eligible" : true

      return matchesSearch && matchesEligibility
    })
  }, [finalExams, search, showEligibleOnly])

  const eligibleCount = exams.filter(e => e.eligibilityStatus === "eligible").length
  const scheduledCount = exams.filter(e => e.examStatus === "scheduled").length
  const pendingCount = exams.filter(e => e.eligibilityStatus === "pending").length

  const getStatusIcon = (status: string) => {
    if (status === "eligible" || status === "scheduled") return <CheckCircle className="w-4 h-4" />
    return <AlertCircle className="w-4 h-4" />
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Төгсөх шалгалтууд</h1>
          <p className="text-muted-foreground">Сурагчдын төгсөх жолооны шалгалтыг товлож удирдах</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90" onClick={() => setIsCreateOpen(true)}>
          <Plus className="w-4 h-4" />
          Шалгалт товлох
        </button>
      </div>

      {/* Important Note */}
      <Card className="p-4 border-l-4 border-l-primary bg-primary/5">
        <p className="text-sm font-medium text-foreground">
          Төгсөх шалгалтыг заавал сургалтын төвийн танхимд өгнө. Сурагч бүх шаардлагатай видео, онолын тестээ дуусгасны дараа л шалгалтын эрх нь нээгдэнэ.
        </p>
      </Card>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Эрхтэй</p>
              <p className="text-3xl font-bold text-foreground">{eligibleCount}</p>
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Товлогдсон</p>
              <p className="text-3xl font-bold text-foreground">{scheduledCount}</p>
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Хүлээгдэж буй</p>
              <p className="text-3xl font-bold text-foreground">{pendingCount}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4 flex items-center gap-4">
        <Input placeholder="Сурагчийн нэрээр хайх..." className="flex-1" value={search} onChange={(event) => setSearch(event.target.value)} />
        <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-secondary" onClick={() => setShowEligibleOnly((current) => !current)}>
          <Filter className="w-4 h-4" />
          {showEligibleOnly ? "Бүгдийг харах" : "Эрхтэй"}
        </button>
      </Card>

      {/* Exams Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary/30">
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Сурагч</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Гүйцэтгэл</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Шалгалтын эрх</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Шалгалтын төлөв</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Дэлгэрэнгүй</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">Үйлдэл</th>
              </tr>
            </thead>
            <tbody>
              {exams.map((exam) => (
                <tr key={exam.id} className="border-b border-border hover:bg-secondary/20 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback>{exam.student.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <p className="font-medium text-foreground">{exam.student}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <p className="text-foreground font-medium">{exam.completedVideos}/{exam.totalVideos} видео</p>
                      <p className="text-muted-foreground">{exam.completedTests}/{exam.totalTests} тест</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge className={exam.eligibilityStatus === "eligible" ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}>
                      {getStatusIcon(exam.eligibilityStatus)}
                      <span className="ml-1">{exam.eligibilityStatus === "eligible" ? "Эрхтэй" : "Хүлээгдэж буй"}</span>
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    {exam.examStatus === "scheduled" ? (
                      <Badge className="bg-blue-100 text-blue-800">
                        <Calendar className="w-3 h-3 mr-1" />
                        Товлогдсон
                      </Badge>
                    ) : (
                      <Badge className="bg-gray-100 text-gray-800">Хүлээгдэж буй</Badge>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {exam.scheduledDate ? (
                      <div className="text-sm space-y-1">
                        <div className="flex items-center gap-2 text-foreground">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <span>{exam.scheduledDate}</span>
                        </div>
                        <div className="flex items-center gap-2 text-foreground">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          <span>{exam.scheduledTime}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground text-xs">
                          <MapPin className="w-4 h-4" />
                          <span>{exam.classroom}</span>
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">Товлогдоогүй</p>
                    )}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button className="p-2 hover:bg-secondary rounded-lg transition-colors" onClick={() => setSelectedExam(exam)}>
                      <Eye className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Төгсөх шалгалт товлох</DialogTitle>
            <DialogDescription>Зөвхөн бүх видео, тестээ дуусгасан сурагчийг танхимын шалгалтад оруулна.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <select className="h-10 rounded-md border border-input bg-background px-3 text-sm" value={form.student} onChange={(event) => setForm((current) => ({ ...current, student: event.target.value }))}>
              {finalExams.filter((exam) => exam.eligibilityStatus === "eligible").map((exam) => (
                <option key={exam.id} value={exam.student}>{exam.student}</option>
              ))}
            </select>
            <div className="grid grid-cols-2 gap-4">
              <Input type="date" value={form.scheduledDate} onChange={(event) => setForm((current) => ({ ...current, scheduledDate: event.target.value }))} />
              <Input type="time" value={form.scheduledTime} onChange={(event) => setForm((current) => ({ ...current, scheduledTime: event.target.value }))} />
            </div>
            <Input placeholder="Танхим" value={form.classroom} onChange={(event) => setForm((current) => ({ ...current, classroom: event.target.value }))} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Болих</Button>
            <Button
              onClick={() => {
                const existingExam = finalExams.find((exam) => exam.student === form.student)
                if (!existingExam) return
                addFinalExam({
                  student: form.student,
                  scheduledDate: form.scheduledDate,
                  scheduledTime: form.scheduledTime,
                  classroom: form.classroom,
                  eligibilityStatus: "eligible",
                  examStatus: "scheduled",
                  completedVideos: existingExam.completedVideos,
                  totalVideos: existingExam.totalVideos,
                  completedTests: existingExam.completedTests,
                  totalTests: existingExam.totalTests,
                })
                setIsCreateOpen(false)
              }}
              disabled={!form.student || !form.scheduledDate || !form.scheduledTime}
            >
              Товлох
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!selectedExam} onOpenChange={(open) => !open && setSelectedExam(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedExam?.student}</DialogTitle>
            <DialogDescription>Төгсөх шалгалтын дэлгэрэнгүй</DialogDescription>
          </DialogHeader>
          {selectedExam && (
            <div className="grid gap-4 text-sm">
              <Card className="p-4 bg-muted/40">
                <p className="text-muted-foreground mb-1">Шалгалтын байдал</p>
                <p className="font-medium text-foreground">
                  {selectedExam.eligibilityStatus === "eligible" ? "Шалгалтын эрх нээгдсэн." : "Одоогоор эрх нээгдээгүй."}
                </p>
              </Card>
              <div className="grid grid-cols-2 gap-4">
                <Card className="p-4 bg-muted/40">
                  <p className="text-muted-foreground mb-1">Видео</p>
                  <p className="font-medium text-foreground">{selectedExam.completedVideos}/{selectedExam.totalVideos}</p>
                </Card>
                <Card className="p-4 bg-muted/40">
                  <p className="text-muted-foreground mb-1">Тест</p>
                  <p className="font-medium text-foreground">{selectedExam.completedTests}/{selectedExam.totalTests}</p>
                </Card>
              </div>
              <Card className="p-4 bg-muted/40">
                <p className="text-muted-foreground mb-1">Танхимын мэдээлэл</p>
                <p className="font-medium text-foreground">{selectedExam.classroom ?? "Хуваарь гараагүй"}</p>
              </Card>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
