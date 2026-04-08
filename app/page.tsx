"use client"

import { useState } from "react"
import { Smartphone, Layout, LogOut } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { StudentShell } from "@/components/student-shell"
import { InstructorShell } from "@/components/instructor-shell"
import { AdminShell } from "@/components/admin/admin-shell"
import { AdminDemoProvider } from "@/components/admin/admin-demo-context"

type AppView = "student" | "instructor" | "admin" | "switcher"

const APP_SHELLS: Record<Exclude<AppView, "switcher">, React.ReactNode> = {
  student: <StudentShell />,
  instructor: <InstructorShell />,
  admin: <AdminShell />,
}

export default function Home() {
  const [activeApp, setActiveApp] = useState<AppView>("switcher")

  return (
    <AdminDemoProvider>
      {activeApp !== "switcher" ? (
        <>
          {APP_SHELLS[activeApp]}
          <button
            onClick={() => setActiveApp("switcher")}
            className="fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-2 bg-destructive text-destructive-foreground rounded-lg font-medium hover:bg-destructive/90 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Сонголт руу буцах
          </button>
        </>
      ) : (
        <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-accent/10 flex items-center justify-center p-8">
          <div className="max-w-6xl w-full">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-bold text-2xl">
                  D
                </div>
              </div>
              <h1 className="text-4xl font-bold text-foreground mb-2">DriveReady</h1>
              <p className="text-lg text-muted-foreground">Жолооны сургалтын нэгдсэн платформ</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card
                onClick={() => setActiveApp("student")}
                className="p-8 cursor-pointer hover:shadow-lg hover:border-primary transition-all hover:scale-105"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                    <Smartphone className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Сурагчийн апп</h2>
                  <p className="text-muted-foreground mb-4">
                    Сурагч хичээл захиалах, ахицаа хянах, онол үзэх, шалгалтад бэлтгэхэд зориулагдсан
                  </p>
                  <div className="space-y-2 w-full text-left text-sm">
                    <div><Badge className="mr-2">📱 Гар утсанд төвлөрсөн</Badge></div>
                    <div><Badge className="mr-2">📚 Онолын сургалт</Badge></div>
                    <div><Badge className="mr-2">📅 Хичээл захиалах</Badge></div>
                  </div>
                  <button onClick={() => setActiveApp("student")} className="mt-6 w-full py-2 px-4 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                    Апп нээх
                  </button>
                </div>
              </Card>

              <Card
                onClick={() => setActiveApp("instructor")}
                className="p-8 cursor-pointer hover:shadow-lg hover:border-accent transition-all hover:scale-105"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-4">
                    <Smartphone className="w-8 h-8 text-accent" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Багшийн апп</h2>
                  <p className="text-muted-foreground mb-4">
                    Багш хуваарь удирдах, ирц тэмдэглэх, үнэлгээ өгөх, тайлан илгээхэд зориулагдсан
                  </p>
                  <div className="space-y-2 w-full text-left text-sm">
                    <div><Badge className="mr-2">📱 Гар утсанд төвлөрсөн</Badge></div>
                    <div><Badge className="mr-2">📅 Хуваарь удирдлага</Badge></div>
                    <div><Badge className="mr-2">📝 Сурагчийн тайлан</Badge></div>
                  </div>
                  <button onClick={() => setActiveApp("instructor")} className="mt-6 w-full py-2 px-4 bg-accent text-accent-foreground rounded-lg font-medium hover:bg-accent/90 transition-colors">
                    Апп нээх
                  </button>
                </div>
              </Card>

              <Card
                onClick={() => setActiveApp("admin")}
                className="p-8 cursor-pointer hover:shadow-lg hover:border-green-500 transition-all hover:scale-105"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center mb-4">
                    <Layout className="w-8 h-8 text-green-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Админы самбар</h2>
                  <p className="text-muted-foreground mb-4">
                    Админ контент, хуваарь, төлбөр, шалгалтын эрх, тайлан удирдахад зориулагдсан
                  </p>
                  <div className="space-y-2 w-full text-left text-sm">
                    <div><Badge className="mr-2">🖥️ Вэб интерфэйс</Badge></div>
                    <div><Badge className="mr-2">📊 Шинжилгээ тайлан</Badge></div>
                    <div><Badge className="mr-2">👥 Хэрэглэгчийн удирдлага</Badge></div>
                  </div>
                  <button onClick={() => setActiveApp("admin")} className="mt-6 w-full py-2 px-4 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors">
                    Самбар нээх
                  </button>
                </div>
              </Card>
            </div>

            <Card className="mt-12 p-8 border-primary/20">
              <h3 className="text-2xl font-bold text-foreground mb-6 text-center">Платформын онцлогууд</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">🎓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Онолын сургалт</h4>
                    <p className="text-sm text-muted-foreground">Видео, текст материал, тесттэй бүтэцтэй модулиуд</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">📅</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Хичээл захиалга</h4>
                    <p className="text-sm text-muted-foreground">Багшийн профайл, үнэлгээтэйгээр хялбар захиалах боломж</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">📈</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Ахицын хяналт</h4>
                    <p className="text-sm text-muted-foreground">Сурагчийн суралцах явцыг бодит цаг дээр харах боломж</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">🎯</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Төгсөх шалгалтын бэлэн байдал</h4>
                    <p className="text-sm text-muted-foreground">Шалгалтын эрх нээгдсэн эсэхийг тодорхой харуулна</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">💳</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Төлбөрийн удирдлага</h4>
                    <p className="text-sm text-muted-foreground">Төлбөр, нэхэмжлэл, санхүүгийн тайланг хянах боломж</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">🏆</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Амжилт ба шагнал</h4>
                    <p className="text-sm text-muted-foreground">Сурагчийг үе шаттай урамшуулал, badge-аар идэвхжүүлнэ</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}
    </AdminDemoProvider>
  )
}
