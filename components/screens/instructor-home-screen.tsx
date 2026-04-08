"use client"

import { Clock, MapPin, CheckCircle, AlertCircle, ChevronRight, Calendar, Users, BarChart3 } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAdminDemo } from "@/components/admin/admin-demo-context"

interface InstructorHomeScreenProps {
  onNavigate: (tab: string) => void
  onNotify: (message: string) => void
}

export function InstructorHomeScreen({ onNavigate, onNotify }: InstructorHomeScreenProps) {
  const { instructors, lessons, students } = useAdminDemo()
  const instructor = instructors.find((item) => item.status === "active") ?? instructors[0]
  const instructorLessons = lessons.filter((lesson) => lesson.instructor === instructor?.name)
  const studentMap = new Map(students.map((student) => [student.name, student]))
  const todayLessons = instructorLessons.slice(0, 2).map((lesson) => ({
    id: lesson.id,
    student: lesson.student,
    studentAvatar: studentMap.get(lesson.student)?.avatar,
    time: lesson.time,
    location: lesson.branch,
    status: lesson.status === "scheduled" ? "pending" : lesson.status,
    type: lesson.note || "Практик",
  }))

  const nextLessonRecord = instructorLessons.find((lesson) => lesson.status === "scheduled") ?? instructorLessons[0]
  const nextLesson = {
    student: nextLessonRecord?.student ?? "Сурагч хуваарилагдаагүй",
    studentAvatar: studentMap.get(nextLessonRecord?.student ?? "")?.avatar,
    time: nextLessonRecord?.time ?? "--:--",
    location: nextLessonRecord?.branch ?? "Төв салбар",
    status: "upcoming",
    type: nextLessonRecord?.note || "Практик",
  }

  const stats = [
    { label: "Өнөөдрийн хичээл", value: String(instructorLessons.length), icon: Clock },
    { label: "Идэвхтэй сурагч", value: String(new Set(instructorLessons.map((lesson) => lesson.student)).size), icon: Users },
  ]

  return (
    <div className="px-6 pb-32">
      {/* Header */}
      <header className="flex items-center justify-between py-4">
        <div>
          <p className="text-muted-foreground text-sm">Тавтай морил</p>
          <h1 className="text-2xl font-bold text-foreground">{instructor?.name ?? "Багш"}</h1>
        </div>
        <Avatar className="w-11 h-11 border-2 border-primary">
          <AvatarImage src={instructor?.avatar} />
          <AvatarFallback>MD</AvatarFallback>
        </Avatar>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label} className="p-4 flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Next Lesson - Prominent */}
      <div className="mb-6">
        <h3 className="font-semibold text-foreground mb-3">Дараагийн хичээл</h3>
        <Card className="p-4 border-l-4 border-l-accent bg-accent/5">
          <div className="flex items-center gap-4 mb-4">
            <Avatar className="w-14 h-14">
              <AvatarImage src={nextLesson.studentAvatar} />
              <AvatarFallback>SS</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h4 className="font-semibold text-foreground">{nextLesson.student}</h4>
              <Badge className="mt-1 bg-primary/10 text-primary hover:bg-primary/20">
                {nextLesson.type}
              </Badge>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <Clock className="w-4 h-4" />
              <span>{nextLesson.time}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <MapPin className="w-4 h-4" />
              <span>{nextLesson.location}</span>
            </div>
          </div>
          <button className="w-full mt-4 py-2 px-4 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors" onClick={() => onNotify(`${nextLesson.student} сурагчийн хичээл эхэллээ. Тайлан илгээхдээ reports таб руу шилжинэ.`)}>
            Хичээл эхлүүлэх
          </button>
        </Card>
      </div>

      {/* Today's Lessons */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-foreground">Өнөөдрийн хуваарь</h3>
          <button className="text-primary text-sm font-medium flex items-center gap-1" onClick={() => onNavigate("schedule")}>
            Бүгдийг харах <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-3">
          {todayLessons.map((lesson) => (
            <Card key={lesson.id} className="p-4">
              <div className="flex items-center gap-4 mb-3">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={lesson.studentAvatar} />
                  <AvatarFallback>ST</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">{lesson.student}</h4>
                  <p className="text-xs text-muted-foreground">{lesson.type} хичээл</p>
                </div>
                <div className="text-right">
                  {lesson.status === "completed" && (
                    <Badge className="bg-green-100 text-green-800">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Дууссан
                    </Badge>
                  )}
                  {lesson.status === "pending" && (
                    <Badge className="bg-amber-100 text-amber-800">
                      <AlertCircle className="w-3 h-3 mr-1" />
                      Явж байна
                    </Badge>
                  )}
                </div>
              </div>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center gap-4">
                  <span>{lesson.time}</span>
                  <span>•</span>
                  <span>{lesson.location}</span>
                </div>
                {lesson.status === "pending" && (
                  <button className="text-primary font-medium hover:underline" onClick={() => onNavigate("reports")}>
                    Тайлан илгээх
                  </button>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="font-semibold text-foreground mb-3">Хурдан үйлдэл</h3>
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4 bg-primary text-primary-foreground cursor-pointer hover:opacity-90 transition-opacity" onClick={() => onNavigate("schedule")}>
            <Calendar className="w-6 h-6 mb-2" />
            <h4 className="font-semibold mb-1">Хуваарь харах</h4>
            <p className="text-xs text-primary-foreground/80">7 хоног эсвэл сар</p>
          </Card>
          <Card className="p-4 bg-accent text-accent-foreground cursor-pointer hover:opacity-90 transition-opacity" onClick={() => onNavigate("reports")}>
            <BarChart3 className="w-6 h-6 mb-2" />
            <h4 className="font-semibold mb-1">Тайлан илгээх</h4>
            <p className="text-xs text-accent-foreground/80">Хичээлийн санал</p>
          </Card>
        </div>
      </div>
    </div>
  )
}
