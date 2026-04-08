"use client"

import { useMemo, useState } from "react"
import { Star, Eye, Plus, Filter } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useAdminDemo, type InstructorRecord } from "./admin-demo-context"

export function AdminInstructorsPage() {
  const { instructors, addInstructor } = useAdminDemo()
  const [search, setSearch] = useState("")
  const [showActiveOnly, setShowActiveOnly] = useState(false)
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [selectedInstructor, setSelectedInstructor] = useState<InstructorRecord | null>(null)
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    avatar: "",
    branch: "Төв салбар",
    experience: "",
    specialties: "",
    activeStudents: "0",
    totalLessons: "0",
    rating: "4.8",
    bio: "",
    status: "active" as const,
  })

  const filteredInstructors = useMemo(() => {
    return instructors.filter((instructor) => {
      const matchesSearch = `${instructor.name} ${instructor.email}`.toLowerCase().includes(search.toLowerCase())
      const matchesStatus = showActiveOnly ? instructor.status === "active" : true

      return matchesSearch && matchesStatus
    })
  }, [instructors, search, showActiveOnly])

  const handleSubmit = () => {
    addInstructor({
      name: form.name,
      email: form.email,
      phone: form.phone,
      avatar: form.avatar,
      branch: form.branch,
      experience: form.experience,
      specialties: form.specialties.split(",").map((item) => item.trim()).filter(Boolean),
      activeStudents: Number(form.activeStudents),
      totalLessons: Number(form.totalLessons),
      rating: Number(form.rating),
      bio: form.bio,
      status: form.status,
    })
    setForm({
      name: "",
      email: "",
      phone: "",
      avatar: "",
      branch: "Төв салбар",
      experience: "",
      specialties: "",
      activeStudents: "0",
      totalLessons: "0",
      rating: "4.8",
      bio: "",
      status: "active",
    })
    setIsCreateOpen(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Багш нар</h1>
          <p className="text-muted-foreground">Багшийн профайл болон оноолтыг удирдах</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90" onClick={() => setIsCreateOpen(true)}>
          <Plus className="w-4 h-4" />
          Багш нэмэх
        </button>
      </div>

      {/* Filters */}
      <Card className="p-4 flex items-center gap-4">
        <Input placeholder="Нэр эсвэл и-мэйлээр хайх..." className="flex-1" value={search} onChange={(event) => setSearch(event.target.value)} />
        <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-secondary" onClick={() => setShowActiveOnly((current) => !current)}>
          <Filter className="w-4 h-4" />
          {showActiveOnly ? "Бүгдийг харах" : "Идэвхтэй"}
        </button>
      </Card>

      {/* Instructors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredInstructors.map((instructor) => (
          <Card key={instructor.id} className="p-6 hover:border-primary transition-colors cursor-pointer" onClick={() => setSelectedInstructor(instructor)}>
            <div className="flex items-start gap-4 mb-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src={instructor.avatar} />
                <AvatarFallback>{instructor.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">{instructor.name}</h3>
                <p className="text-sm text-muted-foreground">{instructor.email}</p>
                <Badge className="mt-2 bg-primary/10 text-primary">{instructor.experience}</Badge>
              </div>
            </div>

            {/* Specialties */}
            <div className="mb-4">
              <p className="text-xs font-medium text-muted-foreground mb-2">ЧИГЛЭЛҮҮД</p>
              <div className="flex flex-wrap gap-2">
                {instructor.specialties.map((specialty) => (
                  <Badge key={specialty} className="bg-secondary text-foreground hover:bg-secondary/80">
                    {specialty}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 py-4 border-y border-border">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{instructor.activeStudents}</p>
                <p className="text-xs text-muted-foreground">Идэвхтэй</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{instructor.totalLessons}</p>
                <p className="text-xs text-muted-foreground">Хичээл</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1">
                  <Star className="w-4 h-4 fill-primary text-primary" />
                  <p className="font-bold text-primary">{instructor.rating}</p>
                </div>
                <p className="text-xs text-muted-foreground">Үнэлгээ</p>
              </div>
            </div>

            {/* Status & Action */}
            <div className="mt-4 flex items-center justify-between">
              <Badge className="bg-green-100 text-green-800">
                {instructor.status === "active" ? "Идэвхтэй" : "Идэвхгүй"}
              </Badge>
              <button className="p-2 hover:bg-secondary rounded-lg transition-colors" onClick={() => setSelectedInstructor(instructor)}>
                <Eye className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Шинэ багш нэмэх</DialogTitle>
            <DialogDescription>Танилцуулгад зориулсан багшийн профайлыг mock data-р нэмнэ.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <Input placeholder="Нэр" value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} />
            <div className="grid grid-cols-2 gap-4">
              <Input placeholder="И-мэйл" value={form.email} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} />
              <Input placeholder="Утас" value={form.phone} onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))} />
            </div>
            <Input placeholder="Туршлага (жишээ: 5 жил)" value={form.experience} onChange={(event) => setForm((current) => ({ ...current, experience: event.target.value }))} />
            <Input placeholder="Чиглэлүүдийг таслалаар" value={form.specialties} onChange={(event) => setForm((current) => ({ ...current, specialties: event.target.value }))} />
            <Input placeholder="Танилцуулга" value={form.bio} onChange={(event) => setForm((current) => ({ ...current, bio: event.target.value }))} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Болих</Button>
            <Button onClick={handleSubmit} disabled={!form.name || !form.email || !form.experience}>Нэмэх</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!selectedInstructor} onOpenChange={(open) => !open && setSelectedInstructor(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedInstructor?.name}</DialogTitle>
            <DialogDescription>{selectedInstructor?.email}</DialogDescription>
          </DialogHeader>
          {selectedInstructor && (
            <div className="grid gap-4">
              <Card className="p-4 bg-muted/40">
                <p className="text-sm text-muted-foreground mb-1">Туршлага</p>
                <p className="font-medium text-foreground">{selectedInstructor.experience}</p>
              </Card>
              <Card className="p-4 bg-muted/40">
                <p className="text-sm text-muted-foreground mb-1">Танилцуулга</p>
                <p className="font-medium text-foreground">{selectedInstructor.bio}</p>
              </Card>
              <Card className="p-4 bg-muted/40">
                <p className="text-sm text-muted-foreground mb-2">Чиглэлүүд</p>
                <div className="flex flex-wrap gap-2">
                  {selectedInstructor.specialties.map((specialty) => (
                    <Badge key={specialty} className="bg-secondary text-foreground">{specialty}</Badge>
                  ))}
                </div>
              </Card>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
