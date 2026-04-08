"use client"

import { useMemo, useState } from "react"
import { BookOpen, Plus } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useAdminDemo } from "./admin-demo-context"

const initialForm = {
  title: "",
  category: "B ангилал",
  durationWeeks: "6",
  price: "850000",
  theoryModules: "10",
  practicalLessons: "12",
  status: "published" as const,
}

export function AdminCoursesPage() {
  const { courses, addCourse } = useAdminDemo()
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [form, setForm] = useState(initialForm)

  const publishedCount = useMemo(() => courses.filter((course) => course.status === "published").length, [courses])

  const handleSubmit = () => {
    addCourse({
      title: form.title,
      category: form.category,
      durationWeeks: Number(form.durationWeeks),
      price: Number(form.price),
      theoryModules: Number(form.theoryModules),
      practicalLessons: Number(form.practicalLessons),
      status: form.status,
    })
    setForm(initialForm)
    setIsCreateOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Сургалтууд</h1>
          <p className="text-muted-foreground">Сургалтын багц, хугацаа, үнэ болон хичээлийн агуулгыг удирдана.</p>
        </div>
        <Button onClick={() => setIsCreateOpen(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Сургалт үүсгэх
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-5">
          <p className="text-sm text-muted-foreground">Нийт сургалт</p>
          <p className="text-3xl font-bold text-foreground mt-2">{courses.length}</p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-muted-foreground">Нийтлэгдсэн</p>
          <p className="text-3xl font-bold text-foreground mt-2">{publishedCount}</p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-muted-foreground">Дундаж үнэ</p>
          <p className="text-3xl font-bold text-foreground mt-2">
            {Math.round(courses.reduce((sum, item) => sum + item.price, 0) / courses.length).toLocaleString()}
          </p>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{course.title}</h3>
                  <p className="text-sm text-muted-foreground">{course.category}</p>
                </div>
              </div>
              <Badge className={course.status === "published" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}>
                {course.status === "published" ? "Нийтлэгдсэн" : "Ноорог"}
              </Badge>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-muted/40 p-4">
                <p className="text-xs text-muted-foreground">Хугацаа</p>
                <p className="font-semibold text-foreground">{course.durationWeeks} долоо хоног</p>
              </div>
              <div className="rounded-xl bg-muted/40 p-4">
                <p className="text-xs text-muted-foreground">Онол</p>
                <p className="font-semibold text-foreground">{course.theoryModules} модуль</p>
              </div>
              <div className="rounded-xl bg-muted/40 p-4">
                <p className="text-xs text-muted-foreground">Практик</p>
                <p className="font-semibold text-foreground">{course.practicalLessons} хичээл</p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <p className="text-lg font-bold text-foreground">{course.price.toLocaleString()} MNT</p>
              <Button variant="outline" size="sm" onClick={() => window.alert(`${course.title} сургалтын demo card танилцуулгад бэлэн боллоо.`)}>
                Танилцуулах
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Шинэ сургалт үүсгэх</DialogTitle>
            <DialogDescription>Танилцуулгад ашиглах сургалтын mock багц нэмнэ.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <Input placeholder="Сургалтын нэр" value={form.title} onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))} />
            <Input placeholder="Ангилал" value={form.category} onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))} />
            <div className="grid grid-cols-2 gap-4">
              <Input type="number" placeholder="Хугацаа" value={form.durationWeeks} onChange={(event) => setForm((current) => ({ ...current, durationWeeks: event.target.value }))} />
              <Input type="number" placeholder="Үнэ" value={form.price} onChange={(event) => setForm((current) => ({ ...current, price: event.target.value }))} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input type="number" placeholder="Онолын модуль" value={form.theoryModules} onChange={(event) => setForm((current) => ({ ...current, theoryModules: event.target.value }))} />
              <Input type="number" placeholder="Практик хичээл" value={form.practicalLessons} onChange={(event) => setForm((current) => ({ ...current, practicalLessons: event.target.value }))} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Болих</Button>
            <Button onClick={handleSubmit} disabled={!form.title}>Үүсгэх</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
