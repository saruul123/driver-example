"use client"

import { useState } from "react"
import { Settings } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    schoolName: "DriveReady Academy",
    supportPhone: "7000 1234",
    examRule: "Бүх видео болон тест дууссаны дараа танхимын шалгалтын эрх нээгдэнэ.",
    defaultBranch: "Төв салбар",
  })
  const [isSaved, setIsSaved] = useState(false)

  const handleSave = () => {
    setIsSaved(true)
    window.setTimeout(() => setIsSaved(false), 2200)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Тохиргоо</h1>
        <p className="text-muted-foreground">Танилцуулгын demo тохиргоо, системийн үндсэн текстүүд.</p>
      </div>

      <Card className="p-6 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Settings className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground">Байгууллагын мэдээлэл</h2>
            <p className="text-sm text-muted-foreground">Админы самбарт харагдах системийн default утгууд.</p>
          </div>
        </div>
        <Input value={settings.schoolName} onChange={(event) => setSettings((current) => ({ ...current, schoolName: event.target.value }))} />
        <Input value={settings.supportPhone} onChange={(event) => setSettings((current) => ({ ...current, supportPhone: event.target.value }))} />
        <Input value={settings.defaultBranch} onChange={(event) => setSettings((current) => ({ ...current, defaultBranch: event.target.value }))} />
        <Input value={settings.examRule} onChange={(event) => setSettings((current) => ({ ...current, examRule: event.target.value }))} />
        <div className="flex items-center justify-between pt-2">
          <p className={`text-sm transition-opacity ${isSaved ? "text-emerald-600 opacity-100" : "text-muted-foreground opacity-70"}`}>
            {isSaved ? "Тохиргоо хадгалагдлаа." : "Хадгалсны дараа UI дээр утгууд demo байдлаар хадгалагдана."}
          </p>
          <Button onClick={handleSave}>Хадгалах</Button>
        </div>
      </Card>
    </div>
  )
}
