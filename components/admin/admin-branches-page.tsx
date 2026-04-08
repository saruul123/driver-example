"use client"

import { useState } from "react"
import { Building2, Eye, Plus, Users } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useAdminDemo, type BranchRecord } from "./admin-demo-context"

const initialForm = {
  name: "",
  location: "",
  manager: "",
  classrooms: "2",
  activeStudents: "0",
  status: "active" as const,
}

export function AdminBranchesPage() {
  const { branches, addBranch } = useAdminDemo()
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [selectedBranch, setSelectedBranch] = useState<BranchRecord | null>(null)
  const [form, setForm] = useState(initialForm)

  const handleSubmit = () => {
    addBranch({
      name: form.name,
      location: form.location,
      manager: form.manager,
      classrooms: Number(form.classrooms),
      activeStudents: Number(form.activeStudents),
      status: form.status,
    })
    setForm(initialForm)
    setIsCreateOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Салбарууд</h1>
          <p className="text-muted-foreground">Сургалтын төвийн байршил, танхим, ачааллыг удирдана.</p>
        </div>
        <Button onClick={() => setIsCreateOpen(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Салбар нэмэх
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {branches.map((branch) => (
          <Card key={branch.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{branch.name}</h3>
                  <p className="text-sm text-muted-foreground">{branch.location}</p>
                </div>
              </div>
              <Badge className={branch.status === "active" ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-700"}>
                {branch.status === "active" ? "Идэвхтэй" : "Идэвхгүй"}
              </Badge>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="rounded-xl bg-muted/40 p-4">
                <p className="text-xs text-muted-foreground mb-1">Менежер</p>
                <p className="font-medium text-foreground">{branch.manager}</p>
              </div>
              <div className="rounded-xl bg-muted/40 p-4">
                <p className="text-xs text-muted-foreground mb-1">Танхим</p>
                <p className="font-medium text-foreground">{branch.classrooms}</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="w-4 h-4" />
                {branch.activeStudents} идэвхтэй сурагч
              </div>
              <Button variant="outline" size="sm" onClick={() => setSelectedBranch(branch)} className="gap-2">
                <Eye className="w-4 h-4" />
                Дэлгэрэнгүй
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Шинэ салбар нэмэх</DialogTitle>
            <DialogDescription>Танилцуулгад ашиглах шинэ салбарын mock мэдээллийг оруулна.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <Input placeholder="Салбарын нэр" value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} />
            <Input placeholder="Байршил" value={form.location} onChange={(event) => setForm((current) => ({ ...current, location: event.target.value }))} />
            <Input placeholder="Хариуцсан менежер" value={form.manager} onChange={(event) => setForm((current) => ({ ...current, manager: event.target.value }))} />
            <div className="grid grid-cols-2 gap-4">
              <Input type="number" placeholder="Танхимын тоо" value={form.classrooms} onChange={(event) => setForm((current) => ({ ...current, classrooms: event.target.value }))} />
              <Input type="number" placeholder="Идэвхтэй сурагч" value={form.activeStudents} onChange={(event) => setForm((current) => ({ ...current, activeStudents: event.target.value }))} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Болих</Button>
            <Button onClick={handleSubmit} disabled={!form.name || !form.location || !form.manager}>Хадгалах</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!selectedBranch} onOpenChange={(open) => !open && setSelectedBranch(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedBranch?.name}</DialogTitle>
            <DialogDescription>{selectedBranch?.location}</DialogDescription>
          </DialogHeader>
          {selectedBranch && (
            <div className="grid gap-4 text-sm">
              <div className="rounded-xl bg-muted/40 p-4">
                <p className="text-muted-foreground mb-1">Хариуцсан менежер</p>
                <p className="font-medium text-foreground">{selectedBranch.manager}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-muted/40 p-4">
                  <p className="text-muted-foreground mb-1">Танхим</p>
                  <p className="font-medium text-foreground">{selectedBranch.classrooms}</p>
                </div>
                <div className="rounded-xl bg-muted/40 p-4">
                  <p className="text-muted-foreground mb-1">Идэвхтэй сурагч</p>
                  <p className="font-medium text-foreground">{selectedBranch.activeStudents}</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
