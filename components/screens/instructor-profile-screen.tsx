"use client"

import { Award, Bell, Calendar, ChevronRight, Clock, LogOut, Settings, Star, User, Edit2 } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAdminDemo } from "@/components/admin/admin-demo-context"

interface InstructorProfileScreenProps {
  onNotify: (message: string) => void
}

export function InstructorProfileScreen({ onNotify }: InstructorProfileScreenProps) {
  const { instructors, lessons } = useAdminDemo()
  const instructor = instructors.find((item) => item.status === "active") ?? instructors[0]
  const totalStudents = new Set(lessons.filter((lesson) => lesson.instructor === instructor?.name).map((lesson) => lesson.student)).size

  const stats = [
    { label: "Нийт хичээл", value: instructor?.totalLessons ?? 0, icon: Clock },
    { label: "Идэвхтэй сурагч", value: String(totalStudents), icon: User },
    { label: "Үнэлгээ", value: instructor?.rating ?? 0, icon: Star },
  ]

  const availability = [
    { day: "Даваа", status: "Available", hours: "09:00 - 18:00" },
    { day: "Мягмар", status: "Available", hours: "09:00 - 18:00" },
    { day: "Лхагва", status: "Available", hours: "10:00 - 17:00" },
    { day: "Пүрэв", status: "Available", hours: "09:00 - 18:00" },
    { day: "Баасан", status: "Available", hours: "09:00 - 18:00" },
    { day: "Бямба", status: "Limited", hours: "10:00 - 14:00" },
  ]

  const menuItems = [
    { icon: Edit2, label: "Профайл засах", badge: null },
    { icon: Calendar, label: "Цагийн боломж удирдах", badge: null },
    { icon: Award, label: "Гэрчилгээ", badge: null },
    { icon: Bell, label: "Мэдэгдэл", badge: "2" },
    { icon: Settings, label: "Аппын тохиргоо", badge: null },
  ]

  return (
    <div className="px-6 pb-32">
      {/* Header */}
      <header className="py-4 mb-4">
        <h1 className="text-2xl font-bold text-foreground">Профайл</h1>
      </header>

      {/* Instructor Card */}
      <Card className="p-6 mb-6 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
        <div className="flex items-center gap-4 mb-4">
          <Avatar className="w-20 h-20 border-4 border-primary">
            <AvatarImage src={instructor?.avatar} />
            <AvatarFallback>MD</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-xl font-bold text-foreground">{instructor?.name ?? "Багш"}</h2>
            <p className="text-sm text-muted-foreground">{instructor?.email ?? "instructor@driver.mn"}</p>
            <Badge className="mt-2 bg-primary/10 text-primary hover:bg-primary/20">
              {instructor?.experience ?? "0 жил"} туршлага
            </Badge>
          </div>
        </div>

        <div className="flex items-center gap-2 py-3 border-t border-border">
          <Star className="w-5 h-5 fill-primary text-primary" />
          <span className="font-bold text-foreground">{instructor?.rating ?? 0}</span>
          <span className="text-muted-foreground text-sm">({totalStudents} идэвхтэй сурагч)</span>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label} className="p-4 text-center">
              <Icon className="w-5 h-5 text-primary mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </Card>
          )
        })}
      </div>

      {/* Certification */}
      <Card className="p-4 mb-6 border-l-4 border-l-primary">
        <div className="flex items-center gap-3 mb-2">
          <Award className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-foreground">Гэрчилгээ</h3>
        </div>
        <p className="text-sm text-muted-foreground">Ахисан түвшний багшийн гэрчилгээ</p>
        <p className="text-xs text-muted-foreground mt-2">Олгосон: 2023 оны 3 сар • Хүчинтэй хугацаа: 2026 оны 3 сар</p>
      </Card>

      {/* Specialties */}
      <Card className="p-4 mb-6">
        <h3 className="font-semibold text-foreground mb-3">Заах чиглэлүүд</h3>
        <div className="flex flex-wrap gap-2">
          {instructor?.specialties?.map((specialty) => (
            <Badge key={specialty} className="bg-primary/10 text-primary hover:bg-primary/20">
              {specialty}
            </Badge>
          ))}
        </div>
      </Card>

      {/* Weekly Availability */}
      <div className="mb-6">
        <h3 className="font-semibold text-foreground mb-3">7 хоногийн боломжит цаг</h3>
        <div className="space-y-2">
          {availability.map((avail) => (
            <Card key={avail.day} className="p-4 flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">{avail.day}</p>
                <p className="text-sm text-muted-foreground">{avail.hours}</p>
              </div>
              <Badge className={avail.status === "Available" ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}>
                {avail.status === "Available" ? "Боломжтой" : "Хязгаартай"}
              </Badge>
            </Card>
          ))}
        </div>
      </div>

      {/* Menu Items */}
      <div className="space-y-2 mb-6">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <Card 
              key={item.label}
              className="p-4 flex items-center justify-between cursor-pointer hover:bg-secondary/30 transition-colors"
              onClick={() => onNotify(`${item.label} хэсгийн demo action амжилттай ажиллаж байна.`)}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                  <Icon className="w-5 h-5 text-foreground" />
                </div>
                <span className="font-medium text-foreground">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.badge && (
                  <Badge className="bg-primary text-primary-foreground">
                    {item.badge}
                  </Badge>
                )}
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </Card>
          )
        })}
      </div>

      {/* Logout */}
      <button className="w-full p-4 flex items-center justify-center gap-2 text-destructive font-medium rounded-xl border border-destructive/20 hover:bg-destructive/5 transition-colors" onClick={() => onNotify("Demo горимд буцах бол үндсэн дэлгэцийн баруун дээд булангийн товчийг ашиглана уу.")}>
        <LogOut className="w-5 h-5" />
        Гарах
      </button>

      {/* Footer */}
      <p className="text-center text-xs text-muted-foreground mt-6">
        2024 оноос хойш ашиглаж байна • v1.0.0
      </p>
    </div>
  )
}
