"use client"

import { Bell, ChevronRight, Clock, MapPin, Star, Trophy, Car, Zap, Target, Sparkles } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { useAdminDemo } from "@/components/admin/admin-demo-context"

interface HomeScreenProps {
  onNavigate: (tab: string) => void
  onNotify: (message: string) => void
}

export function HomeScreen({ onNavigate, onNotify }: HomeScreenProps) {
  const { students, lessons, instructors, achievements, notifications } = useAdminDemo()
  const currentStudent = students.find((student) => student.status === "active") ?? students[0]
  const studentLessons = lessons.filter((lesson) => lesson.student === currentStudent?.name)
  const upcomingLessonRecord = studentLessons.find((lesson) => lesson.status === "scheduled") ?? studentLessons[0]
  const upcomingInstructor = instructors.find((instructor) => instructor.name === upcomingLessonRecord?.instructor)
  const completedLessons = studentLessons.filter((lesson) => lesson.status === "completed").length
  const drivenHours = studentLessons.length * 2

  const upcomingLesson = {
    instructor: upcomingLessonRecord?.instructor ?? "Багш сонгоно уу",
    date: upcomingLessonRecord?.date ?? "Товлогдоогүй",
    time: upcomingLessonRecord?.time ?? "--:--",
    location: upcomingLessonRecord?.branch ?? currentStudent?.branch ?? "Төв салбар",
    avatar: upcomingInstructor?.avatar,
  }

  const stats = [
    { label: "Жолоодсон цаг", value: String(drivenHours), icon: Clock, trend: `${studentLessons.length} хичээл бүртгэгдсэн` },
    { label: "Дууссан хичээл", value: String(completedLessons), icon: Trophy, trend: `${studentLessons.filter((lesson) => lesson.status === "scheduled").length} хичээл товлогдсон` },
  ]

  const quickActions = [
    { title: "Хичээл захиалах", description: "Дараагийн цагаа товлоорой", color: "bg-primary", icon: Car },
    { title: "Онолын тест", description: "Шалгалтад бэлдэж давт", color: "bg-accent", icon: Target },
  ]

  const showcaseAchievements = achievements.slice(0, 3).map((achievement, index) => ({
    icon: index === 0 ? Zap : index === 1 ? Target : Sparkles,
    label: achievement.title,
    unlocked: achievement.status === "active",
  }))

  return (
    <div className="px-5 pb-32">
      <header className="flex items-center justify-between py-5">
        <div>
          <p className="text-muted-foreground text-sm font-medium">Өглөөний мэнд</p>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">{currentStudent?.name ?? "Сурагч"}</h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative p-2.5 rounded-2xl bg-secondary/80 hover:bg-secondary transition-colors" onClick={() => onNotify(`Танд ${notifications.length} мэдэгдэл байна. Хамгийн сүүлийнх нь: ${notifications[0]?.title ?? "Шинэ update алга"}`)}>
            <Bell className="w-5 h-5 text-foreground" />
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-primary rounded-full ring-2 ring-card" />
          </button>
          <Avatar className="w-12 h-12 ring-2 ring-primary ring-offset-2 ring-offset-card">
            <AvatarImage src={currentStudent?.avatar} />
            <AvatarFallback className="bg-primary text-primary-foreground font-semibold">{currentStudent?.name?.charAt(0) ?? "S"}</AvatarFallback>
          </Avatar>
        </div>
      </header>

      <Card className="p-6 bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground mb-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-foreground/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary-foreground/5 rounded-full translate-y-1/2 -translate-x-1/2" />

        <div className="relative">
          <div className="flex items-start justify-between mb-5">
            <div>
              <p className="text-primary-foreground/70 text-sm font-medium mb-1">Таны ахиц</p>
              <h2 className="text-4xl font-bold tracking-tight">{currentStudent?.progress ?? 0}%</h2>
              <p className="text-sm text-primary-foreground/70 mt-1">шалгалтын бэлэн байдал</p>
            </div>
            <div className="w-20 h-20 rounded-2xl bg-primary-foreground/10 backdrop-blur flex items-center justify-center border border-primary-foreground/20">
              <div className="text-center">
                <Car className="w-8 h-8 mx-auto mb-1" />
                <span className="text-xs font-bold">СУРАГЧ</span>
              </div>
            </div>
          </div>
          <Progress value={currentStudent?.progress ?? 0} className="h-3 bg-primary-foreground/20" />
          <div className="flex items-center justify-between mt-3">
            <p className="text-sm text-primary-foreground/80">Видео: {currentStudent?.videosCompleted ?? 0}/{currentStudent?.videosTotal ?? 0} • Тест: {currentStudent?.testsCompleted ?? 0}/{currentStudent?.testsTotal ?? 0}</p>
            <Badge className="bg-primary-foreground/20 text-primary-foreground border-0 text-xs">
              {currentStudent?.examEligible ? "Шалгалтад бэлэн" : "Хэвийн явж байна"}
            </Badge>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-3 mb-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label} className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              </div>
              <p className="text-xs text-muted-foreground font-medium">{stat.label}</p>
              <p className="text-[10px] text-primary mt-1">{stat.trend}</p>
            </Card>
          )
        })}
      </div>

      <div className="mb-6">
        <h3 className="font-semibold text-foreground text-sm mb-3">Сүүлийн амжилтууд</h3>
        <div className="flex gap-3">
          {showcaseAchievements.map((achievement, index) => {
            const Icon = achievement.icon
            return (
              <div
                key={index}
                className={`flex-1 p-3 rounded-xl text-center transition-all ${
                  achievement.unlocked
                    ? "bg-primary/10 border border-primary/20"
                    : "bg-muted/50 border border-border opacity-50"
                }`}
              >
                <Icon className={`w-5 h-5 mx-auto mb-1 ${achievement.unlocked ? "text-primary" : "text-muted-foreground"}`} />
                <p className={`text-[10px] font-medium ${achievement.unlocked ? "text-primary" : "text-muted-foreground"}`}>
                  {achievement.label}
                </p>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-foreground text-sm">Ирэх хичээл</h3>
          <button className="text-primary text-xs font-medium flex items-center gap-0.5 hover:underline" onClick={() => onNavigate("lessons")}>
            Бүгдийг харах <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <Card className="p-4 border-l-4 border-l-primary hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <Avatar className="w-12 h-12 ring-2 ring-primary/20">
              <AvatarImage src={upcomingLesson.avatar} />
              <AvatarFallback className="bg-primary/10 text-primary font-semibold">SJ</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-foreground text-sm truncate">{upcomingLesson.instructor}</h4>
              <div className="flex items-center gap-1 text-muted-foreground text-xs">
                <Star className="w-3.5 h-3.5 fill-primary text-primary" />
                <span className="font-medium">{upcomingInstructor?.rating ?? 4.8}</span>
                <span className="mx-0.5 text-border">|</span>
                <span>Ахлах багш</span>
              </div>
            </div>
            <Badge className="bg-primary/10 text-primary text-[10px] border-0">Маргааш</Badge>
          </div>
          <div className="mt-3 pt-3 border-t border-border flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              <span>{upcomingLesson.time}</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <MapPin className="w-3.5 h-3.5" />
              <span>{upcomingLesson.location}</span>
            </div>
          </div>
        </Card>
      </div>

      <div>
        <h3 className="font-semibold text-foreground text-sm mb-3">Хурдан үйлдэл</h3>
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <Card
                key={action.title}
                onClick={() => onNavigate(action.title === "Хичээл захиалах" ? "book" : "theory")}
                className={`p-4 ${action.color} text-primary-foreground cursor-pointer hover:scale-[1.02] hover:shadow-lg transition-all active:scale-[0.98]`}
              >
                <Icon className="w-6 h-6 mb-2 opacity-90" />
                <h4 className="font-semibold text-sm mb-0.5">{action.title}</h4>
                <p className="text-[10px] text-primary-foreground/70">{action.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
