"use client"

import { useMemo, useState } from "react"
import { ChevronRight, TrendingUp, Award } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import { useAdminDemo } from "@/components/admin/admin-demo-context"

interface InstructorStudentsScreenProps {
  onNotify: (message: string) => void
}

export function InstructorStudentsScreen({ onNotify }: InstructorStudentsScreenProps) {
  const [search, setSearch] = useState("")
  const { students, instructors, lessons } = useAdminDemo()
  const currentInstructor = instructors.find((instructor) => instructor.status === "active") ?? instructors[0]
  const instructorStudents = students
    .filter((student) => lessons.some((lesson) => lesson.instructor === currentInstructor?.name && lesson.student === student.name))
    .map((student) => ({
      id: student.id,
      name: student.name,
      avatar: student.avatar,
      progress: student.progress,
      lessons: lessons.filter((lesson) => lesson.student === student.name && lesson.instructor === currentInstructor?.name).length,
      testReady: student.examEligible,
      rating: 4.5 + (student.progress / 1000),
      lastLesson: lessons.find((lesson) => lesson.student === student.name && lesson.instructor === currentInstructor?.name)?.date ?? "Товлогдоогүй",
    }))

  const stats = [
    { label: "Нийт сурагч", value: instructorStudents.length },
    { label: "Шалгалтад бэлэн", value: instructorStudents.filter(s => s.testReady).length },
    { label: "Дундаж үнэлгээ", value: instructorStudents.length ? (instructorStudents.reduce((sum, s) => sum + s.rating, 0) / instructorStudents.length).toFixed(1) : "0.0" }
  ]

  const filteredStudents = useMemo(() => {
    return instructorStudents.filter((student) => student.name.toLowerCase().includes(search.toLowerCase()))
  }, [instructorStudents, search])

  return (
    <div className="px-6 pb-32">
      {/* Header */}
      <header className="py-4 mb-4">
        <h1 className="text-2xl font-bold text-foreground mb-4">Миний сурагчид</h1>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Сурагч хайх..."
            className="pl-10"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-3 text-center">
            <p className="text-2xl font-bold text-primary">{stat.value}</p>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </Card>
        ))}
      </div>

      {/* Students List */}
      <div className="space-y-4">
        {filteredStudents.map((student) => (
          <Card key={student.id} className="p-4 cursor-pointer hover:border-primary transition-colors" onClick={() => onNotify(`${student.name}-ийн ахиц ${student.progress}%, сүүлийн хичээл ${student.lastLesson}.`)}>
            <div className="flex items-center gap-4 mb-4">
              <Avatar className="w-14 h-14">
                <AvatarImage src={student.avatar} />
                <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-semibold text-foreground">{student.name}</h4>
                  {student.testReady && (
                    <Badge className="bg-green-100 text-green-800">
                      <Award className="w-3 h-3 mr-1" />
                      Бэлэн
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">{student.lastLesson}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </div>

            {/* Progress Bar */}
            <div className="mb-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-foreground">Суралцах ахиц</span>
                <span className="text-sm font-bold text-primary">{student.progress}%</span>
              </div>
              <Progress value={student.progress} className="h-2" />
            </div>

            {/* Stats Row */}
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-4 text-muted-foreground">
                <span>{student.lessons} хичээл</span>
                <div className="flex items-center gap-1 text-primary">
                  <TrendingUp className="w-4 h-4" />
                  <span>{student.rating}</span>
                </div>
              </div>
              <button className="text-primary text-sm font-medium hover:underline" onClick={(event) => {
                event.stopPropagation()
                onNotify(`${student.name}-ийн дэлгэрэнгүй карт нээгдлээ.`)
              }}>
                Дэлгэрэнгүй
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
