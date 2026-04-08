"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Clock, Star, Check } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useAdminDemo } from "@/components/admin/admin-demo-context"

interface BookScreenProps {
  onBooked: (message: string) => void
}

const monthLabels = ["2026 оны 4 сар", "2026 оны 5 сар", "2026 оны 6 сар"]

export function BookScreen({ onBooked }: BookScreenProps) {
  const { students, instructors, addLesson } = useAdminDemo()
  const currentStudent = students.find((student) => student.status === "active") ?? students[0]
  const [selectedDate, setSelectedDate] = useState(15)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [selectedInstructor, setSelectedInstructor] = useState<string | null>(null)
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(0)

  const currentMonth = monthLabels[selectedMonthIndex]
  const days = Array.from({ length: 30 }, (_, i) => i + 1)
  const dayNames = ["Да", "Мя", "Лх", "Пү", "Ба", "Бя", "Ня"]

  const timeSlots = [
    "9:00 AM", "10:00 AM", "11:00 AM", 
    "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"
  ]

  const instructorCards = instructors.map((instructor) => ({
    id: instructor.id,
    name: instructor.name,
    avatar: instructor.avatar,
    rating: instructor.rating,
    reviews: Math.max(18, Math.round(instructor.totalLessons / 3)),
    specialties: instructor.specialties,
    available: instructor.status === "active",
  }))

  return (
    <div className="px-5 pb-32">
      {/* Header */}
      <header className="py-5">
        <h1 className="text-2xl font-bold text-foreground tracking-tight">Хичээл захиалах</h1>
        <p className="text-muted-foreground text-sm mt-1">Өөрт тохирох цаг, багшаа сонгоно уу</p>
      </header>

      {/* Calendar */}
      <Card className="p-4 mb-5 border-primary/10">
        <div className="flex items-center justify-between mb-4">
          <button className="p-2 rounded-xl hover:bg-secondary transition-colors" onClick={() => setSelectedMonthIndex((current) => Math.max(0, current - 1))}>
            <ChevronLeft className="w-5 h-5 text-muted-foreground" />
          </button>
          <h3 className="font-semibold text-foreground text-sm">{currentMonth}</h3>
          <button className="p-2 rounded-xl hover:bg-secondary transition-colors" onClick={() => setSelectedMonthIndex((current) => Math.min(monthLabels.length - 1, current + 1))}>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Day names */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {dayNames.map((day, i) => (
            <div key={i} className="text-center text-[10px] text-muted-foreground font-semibold py-1 uppercase">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-1">
          {/* Empty cells for alignment (April 2026 starts on Wednesday) */}
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square" />
          ))}
          {days.map((day) => {
            const isSelected = day === selectedDate
            const isPast = day < 7
            const hasSlots = day >= 7 && day % 3 !== 0
            const isToday = day === 7

            return (
              <button
                key={day}
                onClick={() => !isPast && setSelectedDate(day)}
                disabled={isPast}
                className={`aspect-square rounded-lg flex flex-col items-center justify-center text-xs font-medium transition-all ${
                  isSelected
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30 scale-105"
                    : isPast
                      ? "text-muted-foreground/30"
                      : isToday
                        ? "bg-accent/20 text-accent font-bold ring-1 ring-accent/30"
                        : hasSlots
                          ? "text-foreground hover:bg-secondary"
                          : "text-muted-foreground hover:bg-secondary"
                }`}
              >
                {day}
                {hasSlots && !isSelected && !isPast && (
                  <span className="w-1 h-1 rounded-full bg-primary mt-0.5" />
                )}
              </button>
            )
          })}
        </div>
      </Card>

      {/* Time Slots */}
      <div className="mb-5">
        <h3 className="font-semibold text-foreground text-sm mb-3 flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary" />
          Боломжит цагууд
        </h3>
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
          {timeSlots.map((time) => {
            const isSelected = selectedTime === time
            return (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`py-2.5 px-4 rounded-xl text-xs font-semibold transition-all whitespace-nowrap flex-shrink-0 ${
                  isSelected
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                    : "bg-secondary/70 text-secondary-foreground hover:bg-secondary"
                }`}
              >
                {time}
              </button>
            )
          })}
        </div>
      </div>

      {/* Instructors */}
      <div className="mb-6">
        <h3 className="font-semibold text-foreground text-sm mb-3">Багш сонгох</h3>
        <div className="space-y-2">
          {instructorCards.map((instructor) => {
            const isSelected = selectedInstructor === instructor.id
            return (
              <Card 
                key={instructor.id}
                onClick={() => instructor.available && setSelectedInstructor(instructor.id)}
                className={`p-3 cursor-pointer transition-all ${
                  isSelected 
                    ? "ring-2 ring-primary bg-primary/5 shadow-md" 
                    : instructor.available
                      ? "hover:bg-secondary/50 hover:shadow-sm"
                      : "opacity-40 cursor-not-allowed"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12 ring-2 ring-offset-2 ring-offset-card ring-primary/20">
                    <AvatarImage src={instructor.avatar} />
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">{instructor.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-foreground text-sm truncate">{instructor.name}</h4>
                      {isSelected && (
                        <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-primary-foreground" />
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Star className="w-3 h-3 fill-primary text-primary" />
                      <span className="font-medium">{instructor.rating}</span>
                      <span className="mx-0.5 text-border">|</span>
                      <span>{instructor.reviews} үнэлгээ</span>
                    </div>
                    <div className="flex gap-1.5 mt-1.5">
                      {instructor.specialties.map((specialty) => (
                        <span 
                          key={specialty}
                          className="text-[10px] bg-secondary/80 px-2 py-0.5 rounded-md text-secondary-foreground font-medium"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                  {!instructor.available && (
                    <span className="text-[10px] text-muted-foreground bg-muted px-2 py-1 rounded">Завгүй</span>
                  )}
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Book Button */}
      <Button 
        className="w-full h-12 text-sm font-semibold rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all"
        disabled={!selectedTime || !selectedInstructor}
        onClick={() => {
          const instructor = instructorCards.find((item) => item.id === selectedInstructor)
          if (!instructor || !selectedTime || !currentStudent) return
          const month = String(4 + selectedMonthIndex).padStart(2, "0")
          const day = String(selectedDate).padStart(2, "0")
          addLesson({
            student: currentStudent.name,
            instructor: instructor.name,
            branch: currentStudent.branch,
            date: `2026-${month}-${day}`,
            time: selectedTime,
            vehicle: "Prius 30",
            status: "scheduled",
            note: `${instructor.specialties[0] ?? "Практик"} хичээл`,
          })
          onBooked(`${selectedDate}-ны өдөр ${selectedTime} цагт ${instructor.name} багштай хичээл амжилттай товлогдлоо.`)
        }}
      >
        Цаг захиалах - {(currentStudent?.course ? 65000 : 0).toLocaleString()}₮
      </Button>
    </div>
  )
}
