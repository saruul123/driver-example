"use client"

import { useState } from "react"
import { Bell, Plus } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useAdminDemo } from "./admin-demo-context"

const initialForm = {
  title: "",
  audience: "",
  channel: "push" as const,
  scheduledAt: "",
  status: "scheduled" as const,
  message: "",
}

export function AdminNotificationsPage() {
  const { notifications, addNotification } = useAdminDemo()
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [form, setForm] = useState(initialForm)

  const handleSubmit = () => {
    addNotification(form)
    setForm(initialForm)
    setIsCreateOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Мэдэгдэл</h1>
          <p className="text-muted-foreground">Сурагч, багш руу илгээх push, и-мэйл, SMS мэдэгдлийг удирдана.</p>
        </div>
        <Button onClick={() => setIsCreateOpen(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Мэдэгдэл үүсгэх
        </Button>
      </div>

      <div className="space-y-4">
        {notifications.map((notification) => (
          <Card key={notification.id} className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Bell className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{notification.title}</h3>
                  <p className="text-sm text-muted-foreground">{notification.audience} • {notification.channel.toUpperCase()}</p>
                </div>
              </div>
              <Badge className={notification.status === "sent" ? "bg-emerald-100 text-emerald-800" : notification.status === "scheduled" ? "bg-blue-100 text-blue-800" : "bg-amber-100 text-amber-800"}>
                {notification.status === "sent" ? "Илгээгдсэн" : notification.status === "scheduled" ? "Товлосон" : "Ноорог"}
              </Badge>
            </div>
            <p className="text-sm text-foreground mt-4">{notification.message}</p>
            <p className="text-xs text-muted-foreground mt-3">{notification.scheduledAt}</p>
          </Card>
        ))}
      </div>

      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Мэдэгдэл үүсгэх</DialogTitle>
            <DialogDescription>Танилцуулгад зориулж харагдах шинэ мэдэгдлийн жишээ нэмнэ.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <Input placeholder="Гарчиг" value={form.title} onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))} />
            <Input placeholder="Хэнд илгээх" value={form.audience} onChange={(event) => setForm((current) => ({ ...current, audience: event.target.value }))} />
            <Input type="datetime-local" value={form.scheduledAt} onChange={(event) => setForm((current) => ({ ...current, scheduledAt: event.target.value }))} />
            <Textarea placeholder="Мэдэгдлийн текст" value={form.message} onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Болих</Button>
            <Button onClick={handleSubmit} disabled={!form.title || !form.audience || !form.scheduledAt || !form.message}>Үүсгэх</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
