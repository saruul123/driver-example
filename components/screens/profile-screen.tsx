"use client"

import { Award, Bell, Calendar, ChevronRight, CreditCard, HelpCircle, LogOut, Settings, Shield, User } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useAdminDemo } from "@/components/admin/admin-demo-context"

interface ProfileScreenProps {
  onNavigate: (tab: string) => void
  onNotify: (message: string) => void
}

export function ProfileScreen({ onNavigate, onNotify }: ProfileScreenProps) {
  const { students, lessons, payments, achievements, notifications } = useAdminDemo()
  const user = students.find((student) => student.status === "active") ?? students[0]
  const userLessons = lessons.filter((lesson) => lesson.student === user?.name)
  const userPayments = payments.filter((payment) => payment.student === user?.name).slice(0, 2)
  const achievementItems = achievements.slice(0, 5).map((achievement, index) => ({
    id: achievement.id,
    title: achievement.title,
    icon: index === 0 ? "🚗" : index === 1 ? "⏱️" : index === 2 ? "🛣️" : index === 3 ? "⭐" : "🎓",
    earned: achievement.status === "active",
  }))

  const menuItems = [
    { icon: User, label: "Хувийн мэдээлэл", badge: null },
    { icon: Calendar, label: "Хичээлийн түүх", badge: String(userLessons.length) },
    { icon: CreditCard, label: "Төлбөрийн хэрэгсэл", badge: null },
    { icon: Bell, label: "Мэдэгдэл", badge: String(notifications.length) },
    { icon: Shield, label: "Нууцлал ба аюулгүй байдал", badge: null },
    { icon: HelpCircle, label: "Тусламж ба дэмжлэг", badge: null },
    { icon: Settings, label: "Аппын тохиргоо", badge: null },
  ]

  return (
    <div className="px-6 pb-32">
      {/* Header */}
      <header className="py-4">
        <h1 className="text-2xl font-bold text-foreground">Профайл</h1>
      </header>

      {/* Profile Card */}
      <Card className="p-6 mb-6">
        <div className="flex items-center gap-4 mb-4">
          <Avatar className="w-20 h-20 border-4 border-primary">
            <AvatarImage src={user?.avatar} />
            <AvatarFallback>{user?.name?.charAt(0) ?? "S"}</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-xl font-bold text-foreground">{user?.name ?? "Сурагч"}</h2>
            <p className="text-sm text-muted-foreground">{user?.email ?? "student@example.mn"}</p>
            <Badge className="mt-2 bg-primary/10 text-primary hover:bg-primary/20">
              {user?.course ?? "Сургалт"}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">{userLessons.length * 2}</p>
            <p className="text-xs text-muted-foreground">Жолоодсон цаг</p>
          </div>
          <div className="text-center border-x border-border">
            <p className="text-2xl font-bold text-foreground">{userLessons.length}</p>
            <p className="text-xs text-muted-foreground">Хичээл</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">{user?.progress ?? 0}%</p>
            <p className="text-xs text-muted-foreground">Ахиц</p>
          </div>
        </div>
      </Card>

      {/* Final Exam Eligibility */}
      <Card className="p-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-foreground">Төгсөх шалгалтын эрх</h3>
          <Badge className="bg-accent/20 text-accent">{user?.examEligible ? "Нээгдсэн" : "Явц дунд"}</Badge>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">✓</div>
            <span className="text-sm text-foreground">Үзсэн видео: {user?.videosCompleted ?? 0}/{user?.videosTotal ?? 0}</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">✓</div>
            <span className="text-sm text-foreground">Давсан онолын тест: {user?.testsCompleted ?? 0}/{user?.testsTotal ?? 0}</span>
          </div>
          <div className="mt-3 p-3 rounded-lg bg-primary/5 border border-primary/10">
            <p className="text-xs text-muted-foreground">Үлдсэн видео болон онолын тестээ дуусгавал төгсөх шалгалтын эрх нээгдэнэ.</p>
          </div>
        </div>
      </Card>

      {/* Test Readiness Progress */}
      <Card className="p-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-foreground">Нийт ахиц</h3>
          <span className="text-sm text-primary font-medium">{user?.progress ?? 0}%</span>
        </div>
        <Progress value={user?.progress ?? 0} className="h-3 mb-3" />
        <p className="text-sm text-muted-foreground">
          {user?.examEligible ? "Та төгсөх шалгалтын танхимын товлол сонгоход бэлэн байна." : "Шалгалтад бүрэн бэлэн болоход видео болон тестийн үлдэгдлээ дуусгана."}
        </p>
      </Card>

      {/* Payment History */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-primary" />
            Сүүлийн төлбөрүүд
          </h3>
          <button className="text-primary text-sm font-medium" onClick={() => onNotify(`${userPayments.length} төлбөрийн бичлэг олдлоо. Сүүлийн үлдэгдлийн төлөв: ${user?.paymentStatus ?? "paid"}.`)}>Бүгдийг харах</button>
        </div>
        <div className="space-y-2">
          {userPayments.map((payment) => (
            <Card key={payment.id} className="p-4 flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">{payment.course}</p>
                <p className="text-xs text-muted-foreground">{payment.dueDate}-нд бүртгэсэн</p>
              </div>
              <p className="font-semibold text-primary">{payment.amount.toLocaleString()}₮</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <Award className="w-5 h-5 text-primary" />
            Амжилтууд
          </h3>
          <button className="text-primary text-sm font-medium" onClick={() => onNotify(`Нийт ${achievements.length} achievement дүрэм байна. Эхний ${achievementItems.filter((item) => item.earned).length} нь идэвхтэй.`)}>Бүгдийг харах</button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {achievementItems.map((achievement) => (
            <div
              key={achievement.id}
              className={`flex flex-col items-center p-3 rounded-2xl min-w-[80px] ${
                achievement.earned 
                  ? "bg-primary/10" 
                  : "bg-muted opacity-50"
              }`}
            >
              <span className="text-2xl mb-1">{achievement.icon}</span>
              <span className="text-xs text-center text-foreground font-medium">
                {achievement.title}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Menu Items */}
      <div className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <Card 
              key={item.label}
              className="p-4 flex items-center justify-between cursor-pointer hover:bg-secondary/30 transition-colors"
              onClick={() => {
                if (item.label === "Хичээлийн түүх") {
                  onNavigate("lessons")
                  return
                }
                onNotify(`${item.label} хэсгийн demo detail удахгүй нээгдэнэ.`)
              }}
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
      <button className="w-full mt-6 p-4 flex items-center justify-center gap-2 text-destructive font-medium rounded-xl border border-destructive/20 hover:bg-destructive/5 transition-colors" onClick={() => onNotify("Demo горимд гаргах үйлдлийг үндсэн дэлгэцийн баруун дээд товчоор ашиглана уу.")}>
        <LogOut className="w-5 h-5" />
        Гарах
      </button>

      {/* Footer */}
      <p className="text-center text-xs text-muted-foreground mt-6">
        {user?.enrolled ?? "2026-04-07"}-с хойш хэрэглэж байна • v1.0.0
      </p>
    </div>
  )
}
