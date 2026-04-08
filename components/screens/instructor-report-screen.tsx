"use client"

import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useState } from "react"
import { useAdminDemo } from "@/components/admin/admin-demo-context"

interface InstructorReportScreenProps {
  onNotify: (message: string) => void
}

export function InstructorReportScreen({ onNotify }: InstructorReportScreenProps) {
  const { students, instructors, lessons } = useAdminDemo()
  const currentInstructor = instructors.find((instructor) => instructor.status === "active") ?? instructors[0]
  const reportStudents = students
    .filter((student) => lessons.some((lesson) => lesson.instructor === currentInstructor?.name && lesson.student === student.name))
    .map((student) => ({ id: student.id, name: student.name, avatar: student.avatar }))
  const [formData, setFormData] = useState({
    studentSelect: reportStudents[0]?.id ?? "",
    attendance: "present",
    drivingScore: 7,
    theoryScore: 8,
    feedback: ""
  })
  const selectedStudent = reportStudents.find(s => s.id === formData.studentSelect)

  return (
    <div className="px-6 pb-32">
      {/* Header */}
      <header className="py-4 mb-4">
        <h1 className="text-2xl font-bold text-foreground">Тайлан илгээх</h1>
        <p className="text-sm text-muted-foreground">Хичээлийн ирц, санал тэмдэглэнэ</p>
      </header>

      {/* Student Selection */}
      <Card className="p-4 mb-6">
        <label className="block text-sm font-medium text-foreground mb-3">Сурагч сонгох</label>
        <select 
          value={formData.studentSelect}
          onChange={(e) => setFormData({...formData, studentSelect: e.target.value})}
          className="w-full p-3 border border-border rounded-lg text-foreground bg-background"
        >
          {reportStudents.map(student => (
            <option key={student.id} value={student.id}>{student.name}</option>
          ))}
        </select>

        {selectedStudent && (
          <div className="mt-4 flex items-center gap-3 p-3 bg-secondary rounded-lg">
            <Avatar className="w-12 h-12">
              <AvatarImage src={selectedStudent.avatar} />
              <AvatarFallback>{selectedStudent.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-foreground">{selectedStudent.name}</p>
              <p className="text-xs text-muted-foreground">Тайлан оруулах сурагч</p>
            </div>
          </div>
        )}
      </Card>

      {/* Attendance Status */}
      <Card className="p-4 mb-6">
        <label className="block text-sm font-medium text-foreground mb-3">Ирц</label>
        <div className="flex gap-2">
          {["present", "absent", "cancelled"].map((status) => (
            <button
              key={status}
              onClick={() => setFormData({...formData, attendance: status})}
              className={`flex-1 py-2 px-3 rounded-lg font-medium text-sm transition-colors ${
                formData.attendance === status
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-foreground hover:bg-secondary/80"
              }`}
            >
              {status === "present" ? "Ирсэн" : status === "absent" ? "Ирээгүй" : "Цуцлагдсан"}
            </button>
          ))}
        </div>
      </Card>

      {/* Driving Performance Score */}
      <Card className="p-4 mb-6">
        <label className="block text-sm font-medium text-foreground mb-4">
          Жолоодлогын үнэлгээ
          <span className="float-right text-primary font-bold">{formData.drivingScore}/10</span>
        </label>
        <input
          type="range"
          min="0"
          max="10"
          value={formData.drivingScore}
          onChange={(e) => setFormData({...formData, drivingScore: parseInt(e.target.value)})}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-2">
          <span>Сул</span>
          <span>Маш сайн</span>
        </div>

        <div className="mt-4 p-3 bg-secondary rounded-lg">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-muted-foreground">Анхаарах чиглэл</p>
              <p className="text-foreground font-medium">Эгнээ барих, тоормослох</p>
            </div>
            <div>
              <p className="text-muted-foreground">Давуу тал</p>
              <p className="text-foreground font-medium">Анхаарал, хариу үйлдэл</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Theory Score */}
      <Card className="p-4 mb-6">
        <label className="block text-sm font-medium text-foreground mb-4">
          Онолын ойлголт
          <span className="float-right text-primary font-bold">{formData.theoryScore}/10</span>
        </label>
        <input
          type="range"
          min="0"
          max="10"
          value={formData.theoryScore}
          onChange={(e) => setFormData({...formData, theoryScore: parseInt(e.target.value)})}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-2">
          <span>Дахин ажиллах хэрэгтэй</span>
          <span>Маш сайн</span>
        </div>
      </Card>

      {/* Feedback */}
      <Card className="p-4 mb-6">
        <label className="block text-sm font-medium text-foreground mb-3">Хичээлийн санал</label>
        <textarea
          value={formData.feedback}
          onChange={(e) => setFormData({...formData, feedback: e.target.value})}
          placeholder="Сурагчид зориулсан нэмэлт тэмдэглэл эсвэл зөвлөмжөө бичнэ үү..."
          className="w-full p-3 border border-border rounded-lg text-foreground bg-background placeholder-muted-foreground resize-none"
          rows={4}
        />
      </Card>

      {/* Submit Button */}
      <button className="w-full py-3 px-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors" onClick={() => onNotify(`${selectedStudent?.name ?? "Сурагч"}-ийн хичээлийн тайлан амжилттай илгээгдлээ.`)}>
        Хичээлийн тайлан илгээх
      </button>

      {/* Quick Actions */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button className="py-2 px-4 border border-border text-foreground rounded-lg font-medium hover:bg-secondary transition-colors" onClick={() => onNotify("Тайлан ноорог хэлбэрээр хадгалагдлаа.")}>
          Ноорог хадгалах
        </button>
        <button className="py-2 px-4 border border-border text-foreground rounded-lg font-medium hover:bg-secondary transition-colors" onClick={() => onNotify("Одоогийн өөрчлөлтүүд цуцлагдлаа.")}>
          Болих
        </button>
      </div>
    </div>
  )
}
