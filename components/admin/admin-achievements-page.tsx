"use client"

import { useState } from "react"
import { Medal, Plus } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useAdminDemo } from "./admin-demo-context"

const initialForm = {
  title: "",
  description: "",
  condition: "",
  reward: "",
}

export function AdminAchievementsPage() {
  const { achievements, addAchievement } = useAdminDemo()
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [form, setForm] = useState(initialForm)

  const handleSubmit = () => {
    addAchievement({ ...form, status: "active" })
    setForm(initialForm)
    setIsCreateOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Амжилтууд</h1>
          <p className="text-muted-foreground">Сурагчийн идэвхжүүлэлт, badge, шагналын дүрмийг удирдана.</p>
        </div>
        <Button onClick={() => setIsCreateOpen(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Амжилт нэмэх
        </Button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {achievements.map((achievement) => (
          <Card key={achievement.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center">
                  <Medal className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{achievement.title}</h3>
                  <p className="text-sm text-muted-foreground">{achievement.reward}</p>
                </div>
              </div>
              <Badge className="bg-emerald-100 text-emerald-800">Идэвхтэй</Badge>
            </div>
            <p className="text-sm text-foreground mb-3">{achievement.description}</p>
            <Card className="p-4 bg-muted/40">
              <p className="text-xs text-muted-foreground mb-1">Нээх нөхцөл</p>
              <p className="font-medium text-foreground">{achievement.condition}</p>
            </Card>
          </Card>
        ))}
      </div>

      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Амжилтын дүрэм нэмэх</DialogTitle>
            <DialogDescription>Сурагчийн урамшууллын шинэ badge, нөхцөл, шагналыг үүсгэнэ.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <Input placeholder="Гарчиг" value={form.title} onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))} />
            <Textarea placeholder="Тайлбар" value={form.description} onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))} />
            <Input placeholder="Нөхцөл" value={form.condition} onChange={(event) => setForm((current) => ({ ...current, condition: event.target.value }))} />
            <Input placeholder="Шагнал" value={form.reward} onChange={(event) => setForm((current) => ({ ...current, reward: event.target.value }))} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Болих</Button>
            <Button onClick={handleSubmit} disabled={!form.title || !form.condition || !form.reward}>Нэмэх</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
