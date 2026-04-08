"use client"

import { useMemo, useState } from "react"
import { Filter, Plus, CheckCircle, AlertCircle, Eye } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useAdminDemo, type StudentRecord } from "./admin-demo-context"

export function AdminStudentsPage() {
  const { students, addStudent } = useAdminDemo()
  const [search, setSearch] = useState("")
  const [showEligibleOnly, setShowEligibleOnly] = useState(false)
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState<StudentRecord | null>(null)
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    avatar: "",
    enrolled: "2026-04-07",
    branch: "Төв салбар",
    course: "B ангилал - Стандарт",
    videosCompleted: "0",
    videosTotal: "10",
    testsCompleted: "0",
    testsTotal: "6",
    paymentStatus: "unpaid" as const,
    status: "active" as const,
  })

  const getPaymentBadge = (status: string) => {
    switch (status) {
      case "paid":
        return <Badge className="bg-green-100 text-green-800">Төлсөн</Badge>
      case "partial":
        return <Badge className="bg-amber-100 text-amber-800">Хэсэгчлэн</Badge>
      case "unpaid":
        return <Badge className="bg-red-100 text-red-800">Төлөөгүй</Badge>
      default:
        return null
    }
  }

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesSearch = `${student.name} ${student.email}`.toLowerCase().includes(search.toLowerCase())
      const matchesEligibility = showEligibleOnly ? student.examEligible : true

      return matchesSearch && matchesEligibility
    })
  }, [search, showEligibleOnly, students])

  const handleSubmit = () => {
    addStudent({
      name: form.name,
      email: form.email,
      phone: form.phone,
      avatar: form.avatar,
      enrolled: form.enrolled,
      branch: form.branch,
      course: form.course,
      videosCompleted: Number(form.videosCompleted),
      videosTotal: Number(form.videosTotal),
      testsCompleted: Number(form.testsCompleted),
      testsTotal: Number(form.testsTotal),
      paymentStatus: form.paymentStatus,
      status: form.status,
    })
    setForm({
      name: "",
      email: "",
      phone: "",
      avatar: "",
      enrolled: "2026-04-07",
      branch: "Төв салбар",
      course: "B ангилал - Стандарт",
      videosCompleted: "0",
      videosTotal: "10",
      testsCompleted: "0",
      testsTotal: "6",
      paymentStatus: "unpaid",
      status: "active",
    })
    setIsCreateOpen(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Сурагчид</h1>
          <p className="text-muted-foreground">Сурагчийн элсэлт удирдаж, ахицыг хянах</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90" onClick={() => setIsCreateOpen(true)}>
          <Plus className="w-4 h-4" />
          Сурагч нэмэх
        </button>
      </div>

      {/* Filters */}
      <Card className="p-4 flex items-center gap-4">
        <Input placeholder="Нэр эсвэл и-мэйлээр хайх..." className="flex-1" value={search} onChange={(event) => setSearch(event.target.value)} />
        <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-secondary" onClick={() => setShowEligibleOnly((current) => !current)}>
          <Filter className="w-4 h-4" />
          {showEligibleOnly ? "Бүгдийг харах" : "Шалгалтад бэлэн"}
        </button>
      </Card>

      {/* Students Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary/30">
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Сурагч</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Элссэн</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Видео</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Тест</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Шалгалт</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Төлбөр</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Төлөв</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">Үйлдэл</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id} className="border-b border-border hover:bg-secondary/20 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={student.avatar} />
                        <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-foreground">{student.name}</p>
                        <p className="text-xs text-muted-foreground">{student.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-foreground">{student.enrolled}</td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-foreground">{student.videosCompleted}/{student.videosTotal}</div>
                    <Progress value={(student.videosCompleted / student.videosTotal) * 100} className="mt-2 h-2" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-foreground">{student.testsCompleted}/{student.testsTotal}</div>
                    <Progress value={(student.testsCompleted / student.testsTotal) * 100} className="mt-2 h-2" />
                  </td>
                  <td className="px-6 py-4">
                    {student.examEligible ? (
                      <Badge className="bg-green-100 text-green-800">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Бэлэн
                      </Badge>
                    ) : (
                      <Badge className="bg-amber-100 text-amber-800">
                        <AlertCircle className="w-3 h-3 mr-1" />
                        Хүлээгдэж буй
                      </Badge>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {getPaymentBadge(student.paymentStatus)}
                  </td>
                  <td className="px-6 py-4">
                    <Badge className={student.status === "active" ? "bg-blue-100 text-blue-800" : "bg-gray-100 text-gray-800"}>
                      {student.status === "active" ? "Идэвхтэй" : "Идэвхгүй"}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button className="p-2 hover:bg-secondary rounded-lg transition-colors" onClick={() => setSelectedStudent(student)}>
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
            <DialogTitle>Шинэ сурагч нэмэх</DialogTitle>
            <DialogDescription>Demo танилцуулгад харагдах сурагчийн mock мэдээллийг бүртгэнэ.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <Input placeholder="Нэр" value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} />
            <div className="grid grid-cols-2 gap-4">
              <Input placeholder="И-мэйл" value={form.email} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} />
              <Input placeholder="Утас" value={form.phone} onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input type="date" value={form.enrolled} onChange={(event) => setForm((current) => ({ ...current, enrolled: event.target.value }))} />
              <Input placeholder="Сургалтын нэр" value={form.course} onChange={(event) => setForm((current) => ({ ...current, course: event.target.value }))} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input type="number" placeholder="Видео дууссан" value={form.videosCompleted} onChange={(event) => setForm((current) => ({ ...current, videosCompleted: event.target.value }))} />
              <Input type="number" placeholder="Тест дууссан" value={form.testsCompleted} onChange={(event) => setForm((current) => ({ ...current, testsCompleted: event.target.value }))} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Болих</Button>
            <Button onClick={handleSubmit} disabled={!form.name || !form.email || !form.phone}>Нэмэх</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!selectedStudent} onOpenChange={(open) => !open && setSelectedStudent(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedStudent?.name}</DialogTitle>
            <DialogDescription>{selectedStudent?.email}</DialogDescription>
          </DialogHeader>
          {selectedStudent && (
            <div className="grid gap-4">
              <Card className="p-4 bg-muted/40">
                <p className="text-sm text-muted-foreground mb-1">Сургалт</p>
                <p className="font-medium text-foreground">{selectedStudent.course}</p>
              </Card>
              <div className="grid grid-cols-2 gap-4">
                <Card className="p-4 bg-muted/40">
                  <p className="text-sm text-muted-foreground mb-1">Видео</p>
                  <p className="font-medium text-foreground">{selectedStudent.videosCompleted}/{selectedStudent.videosTotal}</p>
                </Card>
                <Card className="p-4 bg-muted/40">
                  <p className="text-sm text-muted-foreground mb-1">Тест</p>
                  <p className="font-medium text-foreground">{selectedStudent.testsCompleted}/{selectedStudent.testsTotal}</p>
                </Card>
              </div>
              <Card className="p-4 bg-muted/40">
                <p className="text-sm text-muted-foreground mb-1">Тайлбар</p>
                <p className="font-medium text-foreground">
                  {selectedStudent.examEligible ? "Бүх шаардлага хангаж, төгсөх шалгалтын эрхтэй." : "Онолын контент болон тест дутуу тул эрх хараахан нээгдээгүй."}
                </p>
              </Card>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
