"use client"

import { useMemo, useState } from "react"
import { Calendar, Eye, Plus } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useAdminDemo, type LessonRecord } from "./admin-demo-context"

const initialForm = {
  student: "",
  instructor: "",
  branch: "",
  date: "",
  time: "",
  vehicle: "Prius 30",
  note: "",
}

export function AdminLessonsPage() {
  const { lessons, students, instructors, branches, addLesson } = useAdminDemo()
  const [search, setSearch] = useState("")
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [selectedLesson, setSelectedLesson] = useState<LessonRecord | null>(null)
  const [form, setForm] = useState({
    ...initialForm,
    student: students[0]?.name ?? "",
    instructor: instructors[0]?.name ?? "",
    branch: branches[0]?.name ?? "",
  })

  const filteredLessons = useMemo(() => {
    if (!search) return lessons

    return lessons.filter((lesson) => `${lesson.student} ${lesson.instructor} ${lesson.branch}`.toLowerCase().includes(search.toLowerCase()))
  }, [lessons, search])

  const handleSubmit = () => {
    addLesson({
      student: form.student,
      instructor: form.instructor,
      branch: form.branch,
      date: form.date,
      time: form.time,
      vehicle: form.vehicle,
      status: "scheduled",
      note: form.note,
    })
    setForm({
      ...initialForm,
      student: students[0]?.name ?? "",
      instructor: instructors[0]?.name ?? "",
      branch: branches[0]?.name ?? "",
    })
    setIsCreateOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Хичээлүүд</h1>
          <p className="text-muted-foreground">Практик хичээлийг багш, салбар, машинтай нь хамт товлоно.</p>
        </div>
        <Button onClick={() => setIsCreateOpen(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Хичээл товлох
        </Button>
      </div>

      <Card className="p-4">
        <Input placeholder="Сурагч, багш эсвэл салбараар хайх..." value={search} onChange={(event) => setSearch(event.target.value)} />
      </Card>

      <div className="space-y-4">
        {filteredLessons.map((lesson) => (
          <Card key={lesson.id} className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-semibold text-foreground">{lesson.student}</h3>
                  <Badge className={lesson.status === "completed" ? "bg-emerald-100 text-emerald-800" : lesson.status === "cancelled" ? "bg-rose-100 text-rose-800" : "bg-blue-100 text-blue-800"}>
                    {lesson.status === "completed" ? "Дууссан" : lesson.status === "cancelled" ? "Цуцлагдсан" : "Товлогдсон"}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{lesson.instructor} • {lesson.branch}</p>
                <p className="text-sm text-muted-foreground mt-1">{lesson.date} • {lesson.time} • {lesson.vehicle}</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => setSelectedLesson(lesson)} className="gap-2">
                <Eye className="w-4 h-4" />
                Харах
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Хичээл товлох</DialogTitle>
            <DialogDescription>Сурагч, багш, салбар дээр суурилсан шинэ практик цаг үүсгэнэ.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <select className="h-10 rounded-md border border-input bg-background px-3 text-sm" value={form.student} onChange={(event) => setForm((current) => ({ ...current, student: event.target.value }))}>
              {students.map((student) => <option key={student.id} value={student.name}>{student.name}</option>)}
            </select>
            <select className="h-10 rounded-md border border-input bg-background px-3 text-sm" value={form.instructor} onChange={(event) => setForm((current) => ({ ...current, instructor: event.target.value }))}>
              {instructors.map((instructor) => <option key={instructor.id} value={instructor.name}>{instructor.name}</option>)}
            </select>
            <select className="h-10 rounded-md border border-input bg-background px-3 text-sm" value={form.branch} onChange={(event) => setForm((current) => ({ ...current, branch: event.target.value }))}>
              {branches.map((branch) => <option key={branch.id} value={branch.name}>{branch.name}</option>)}
            </select>
            <div className="grid grid-cols-2 gap-4">
              <Input type="date" value={form.date} onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))} />
              <Input type="time" value={form.time} onChange={(event) => setForm((current) => ({ ...current, time: event.target.value }))} />
            </div>
            <Input placeholder="Машины нэр" value={form.vehicle} onChange={(event) => setForm((current) => ({ ...current, vehicle: event.target.value }))} />
            <Input placeholder="Тэмдэглэл" value={form.note} onChange={(event) => setForm((current) => ({ ...current, note: event.target.value }))} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Болих</Button>
            <Button onClick={handleSubmit} disabled={!form.date || !form.time}>Товлох</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!selectedLesson} onOpenChange={(open) => !open && setSelectedLesson(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedLesson?.student}</DialogTitle>
            <DialogDescription>{selectedLesson?.date} • {selectedLesson?.time}</DialogDescription>
          </DialogHeader>
          {selectedLesson && (
            <div className="grid gap-4 text-sm">
              <Card className="p-4 bg-muted/40">
                <p className="text-muted-foreground mb-1">Багш</p>
                <p className="font-medium text-foreground">{selectedLesson.instructor}</p>
              </Card>
              <div className="grid grid-cols-2 gap-4">
                <Card className="p-4 bg-muted/40">
                  <p className="text-muted-foreground mb-1">Салбар</p>
                  <p className="font-medium text-foreground">{selectedLesson.branch}</p>
                </Card>
                <Card className="p-4 bg-muted/40">
                  <p className="text-muted-foreground mb-1">Машин</p>
                  <p className="font-medium text-foreground">{selectedLesson.vehicle}</p>
                </Card>
              </div>
              <Card className="p-4 bg-muted/40">
                <p className="text-muted-foreground mb-1">Тэмдэглэл</p>
                <p className="font-medium text-foreground">{selectedLesson.note || "Тэмдэглэл оруулаагүй"}</p>
              </Card>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
