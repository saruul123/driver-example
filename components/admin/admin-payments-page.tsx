"use client"

import { useMemo, useState } from "react"
import { CreditCard, Plus } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useAdminDemo } from "./admin-demo-context"

const initialForm = {
  student: "",
  course: "",
  amount: "",
  dueDate: "",
  method: "card" as const,
  status: "paid" as const,
}

export function AdminPaymentsPage() {
  const { payments, students, courses, addPayment } = useAdminDemo()
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [form, setForm] = useState({
    ...initialForm,
    student: students[0]?.name ?? "",
    course: courses[0]?.title ?? "",
  })

  const summary = useMemo(() => ({
    paid: payments.filter((payment) => payment.status === "paid").reduce((sum, payment) => sum + payment.amount, 0),
    partial: payments.filter((payment) => payment.status === "partial").reduce((sum, payment) => sum + payment.amount, 0),
    unpaid: payments.filter((payment) => payment.status === "unpaid").reduce((sum, payment) => sum + payment.amount, 0),
  }), [payments])

  const handleSubmit = () => {
    addPayment({
      student: form.student,
      course: form.course,
      amount: Number(form.amount),
      dueDate: form.dueDate,
      method: form.method,
      status: form.status,
    })
    setForm({
      ...initialForm,
      student: students[0]?.name ?? "",
      course: courses[0]?.title ?? "",
    })
    setIsCreateOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Төлбөрүүд</h1>
          <p className="text-muted-foreground">Сургалтын төлбөр, үлдэгдэл, орлогын төлөвийг хянана.</p>
        </div>
        <Button onClick={() => setIsCreateOpen(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Төлбөр бүртгэх
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-5">
          <p className="text-sm text-muted-foreground">Төлсөн</p>
          <p className="text-3xl font-bold text-foreground mt-2">{summary.paid.toLocaleString()} MNT</p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-muted-foreground">Хэсэгчлэн</p>
          <p className="text-3xl font-bold text-foreground mt-2">{summary.partial.toLocaleString()} MNT</p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-muted-foreground">Төлөөгүй</p>
          <p className="text-3xl font-bold text-foreground mt-2">{summary.unpaid.toLocaleString()} MNT</p>
        </Card>
      </div>

      <div className="space-y-4">
        {payments.map((payment) => (
          <Card key={payment.id} className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{payment.student}</h3>
                  <p className="text-sm text-muted-foreground">{payment.course}</p>
                </div>
              </div>
              <Badge className={payment.status === "paid" ? "bg-emerald-100 text-emerald-800" : payment.status === "partial" ? "bg-amber-100 text-amber-800" : "bg-rose-100 text-rose-800"}>
                {payment.status === "paid" ? "Төлсөн" : payment.status === "partial" ? "Хэсэгчлэн" : "Төлөөгүй"}
              </Badge>
            </div>
            <div className="flex items-center justify-between mt-4 text-sm">
              <p className="font-semibold text-foreground">{payment.amount.toLocaleString()} MNT</p>
              <p className="text-muted-foreground">{payment.dueDate} • {payment.method.toUpperCase()}</p>
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Төлбөр бүртгэх</DialogTitle>
            <DialogDescription>Сурагчийн шинэ төлбөр эсвэл үлдэгдлийн бүртгэл нэмнэ.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <select className="h-10 rounded-md border border-input bg-background px-3 text-sm" value={form.student} onChange={(event) => setForm((current) => ({ ...current, student: event.target.value }))}>
              {students.map((student) => <option key={student.id} value={student.name}>{student.name}</option>)}
            </select>
            <select className="h-10 rounded-md border border-input bg-background px-3 text-sm" value={form.course} onChange={(event) => setForm((current) => ({ ...current, course: event.target.value }))}>
              {courses.map((course) => <option key={course.id} value={course.title}>{course.title}</option>)}
            </select>
            <div className="grid grid-cols-2 gap-4">
              <Input type="number" placeholder="Дүн" value={form.amount} onChange={(event) => setForm((current) => ({ ...current, amount: event.target.value }))} />
              <Input type="date" value={form.dueDate} onChange={(event) => setForm((current) => ({ ...current, dueDate: event.target.value }))} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Болих</Button>
            <Button onClick={handleSubmit} disabled={!form.amount || !form.dueDate}>Бүртгэх</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
