"use client"

import { useState } from "react"
import { Download, FileText, Play, Plus, Video, BookOpen, Eye, EyeOff } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useAdminDemo } from "./admin-demo-context"

const MODULE_OPTIONS = ["Модуль 1", "Модуль 2", "Модуль 3", "Модуль 4", "Модуль 5", "Финал"]

const initialForm = {
  title: "",
  module: "Модуль 1",
  type: "video" as const,
  duration: "",
  audience: "Сурагч",
  status: "published" as const,
  description: "",
  thumbnailUrl: "",
  downloadable: false,
}

export function AdminTheoryPage() {
  const { theoryItems, addTheoryItem } = useAdminDemo()
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [form, setForm] = useState(initialForm)
  const [activeModule, setActiveModule] = useState<string>("Бүгд")

  const modules = ["Бүгд", ...Array.from(new Set(theoryItems.map((i) => i.module)))]
  const filtered = activeModule === "Бүгд" ? theoryItems : theoryItems.filter((i) => i.module === activeModule)

  const stats = [
    { label: "Нийт контент", value: theoryItems.length, color: "bg-primary/10 text-primary" },
    { label: "Видео", value: theoryItems.filter((i) => i.type === "video").length, color: "bg-blue-500/10 text-blue-600" },
    { label: "Текст", value: theoryItems.filter((i) => i.type === "text").length, color: "bg-violet-500/10 text-violet-600" },
    { label: "Татаж авах боломжтой", value: theoryItems.filter((i) => i.downloadable).length, color: "bg-emerald-500/10 text-emerald-600" },
  ]

  const handleSubmit = () => {
    addTheoryItem({
      ...form,
      thumbnailUrl: form.thumbnailUrl || undefined,
      description: form.description || undefined,
    })
    setForm(initialForm)
    setIsCreateOpen(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Онолын контент</h1>
          <p className="text-muted-foreground mt-1">Видео, текст, PDF материал оруулж сурагчийн апп руу түгээнэ.</p>
        </div>
        <Button onClick={() => setIsCreateOpen(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Контент нэмэх
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-4 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center font-bold text-lg`}>
              {stat.value}
            </div>
            <p className="text-sm text-muted-foreground leading-tight">{stat.label}</p>
          </Card>
        ))}
      </div>

      {/* Module filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {modules.map((mod) => (
          <button
            key={mod}
            onClick={() => setActiveModule(mod)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              activeModule === mod
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            {mod}
          </button>
        ))}
      </div>

      {/* Content grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {filtered.map((item) => (
          <Card key={item.id} className="overflow-hidden hover:shadow-md transition-shadow">
            {/* Thumbnail for videos */}
            {item.type === "video" && (
              <div className="relative w-full h-44 bg-muted overflow-hidden">
                {item.thumbnailUrl ? (
                  <img
                    src={item.thumbnailUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
                    <Video className="w-12 h-12 text-primary/30" />
                  </div>
                )}
                {/* Play overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                    <Play className="w-6 h-6 text-primary ml-1" />
                  </div>
                </div>
                {/* Duration badge */}
                <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-0.5 rounded">
                  {item.duration}
                </div>
              </div>
            )}

            <div className="p-5">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  {item.type !== "video" && (
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      {item.type === "text"
                        ? <BookOpen className="w-5 h-5 text-primary" />
                        : <FileText className="w-5 h-5 text-primary" />
                      }
                    </div>
                  )}
                  <div>
                    <h3 className="font-semibold text-foreground leading-snug">{item.title}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{item.module}</p>
                  </div>
                </div>
                <Badge className={item.status === "published"
                  ? "bg-emerald-100 text-emerald-800 flex-shrink-0"
                  : "bg-amber-100 text-amber-800 flex-shrink-0"
                }>
                  {item.status === "published" ? "Нийтлэгдсэн" : "Ноорог"}
                </Badge>
              </div>

              {item.description && (
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{item.description}</p>
              )}

              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="outline" className="text-xs gap-1">
                  {item.type === "video" && <Video className="w-3 h-3" />}
                  {item.type === "text" && <BookOpen className="w-3 h-3" />}
                  {item.type === "file" && <FileText className="w-3 h-3" />}
                  {item.type === "video" ? "Видео" : item.type === "text" ? "Текст" : "Файл"}
                </Badge>
                {item.type !== "video" && (
                  <Badge variant="outline" className="text-xs">{item.duration}</Badge>
                )}
                {item.downloadable && (
                  <Badge className="bg-emerald-500/10 text-emerald-700 border-emerald-200 text-xs gap-1">
                    <Download className="w-3 h-3" />
                    Татаж авах боломжтой
                  </Badge>
                )}
                <Badge variant="outline" className="text-xs">{item.audience}</Badge>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Create dialog */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Онолын контент нэмэх</DialogTitle>
            <DialogDescription>Видео, текст эсвэл файл хэлбэрийн шинэ материал оруулна.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <Input
              placeholder="Контентын гарчиг"
              value={form.title}
              onChange={(e) => setForm((c) => ({ ...c, title: e.target.value }))}
            />
            <textarea
              placeholder="Тайлбар (заавал биш)"
              value={form.description}
              onChange={(e) => setForm((c) => ({ ...c, description: e.target.value }))}
              className="min-h-[72px] rounded-md border border-input bg-background px-3 py-2 text-sm resize-none"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                className="h-10 rounded-md border border-input bg-background px-3 text-sm"
                value={form.module}
                onChange={(e) => setForm((c) => ({ ...c, module: e.target.value }))}
              >
                {MODULE_OPTIONS.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
              <select
                className="h-10 rounded-md border border-input bg-background px-3 text-sm"
                value={form.type}
                onChange={(e) => setForm((c) => ({ ...c, type: e.target.value as typeof form.type }))}
              >
                <option value="video">Видео</option>
                <option value="text">Текст</option>
                <option value="file">Файл / PDF</option>
              </select>
            </div>
            <Input
              placeholder="Хугацаа эсвэл хэмжээ (жнь: 18 мин, 4.2 MB)"
              value={form.duration}
              onChange={(e) => setForm((c) => ({ ...c, duration: e.target.value }))}
            />
            {form.type === "video" && (
              <Input
                placeholder="Thumbnail зураг URL (заавал биш)"
                value={form.thumbnailUrl}
                onChange={(e) => setForm((c) => ({ ...c, thumbnailUrl: e.target.value }))}
              />
            )}
            <label className="flex items-center gap-3 cursor-pointer select-none">
              <div
                onClick={() => setForm((c) => ({ ...c, downloadable: !c.downloadable }))}
                className={`w-10 h-6 rounded-full transition-colors relative ${form.downloadable ? "bg-primary" : "bg-muted-foreground/30"}`}
              >
                <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${form.downloadable ? "left-5" : "left-1"}`} />
              </div>
              <span className="text-sm text-foreground">Татаж авах боломжтой</span>
            </label>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Болих</Button>
            <Button onClick={handleSubmit} disabled={!form.title || !form.duration}>Нэмэх</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
