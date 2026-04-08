"use client"

import { LayoutDashboard, Users, UserCheck, Building2, BookOpen, Calendar, FileText, Clipboard, CreditCard, Medal, Bell, BarChart3, Settings } from "lucide-react"
import { Logo } from "./logo"

interface AdminSidebarProps {
  activeSection: string
  onSectionChange: (section: string) => void
}

export function AdminSidebar({ activeSection, onSectionChange }: AdminSidebarProps) {
  const menuItems = [
    { id: "dashboard", label: "Хянах самбар", icon: LayoutDashboard },
    { id: "students", label: "Сурагчид", icon: Users },
    { id: "instructors", label: "Багш нар", icon: UserCheck },
    { id: "branches", label: "Салбарууд", icon: Building2 },
    { id: "courses", label: "Сургалтууд", icon: BookOpen },
    { id: "lessons", label: "Хичээлүүд", icon: Calendar },
    { id: "theory", label: "Онолын контент", icon: FileText },
    { id: "tests", label: "Тест ба сорил", icon: Clipboard },
    { id: "final-exams", label: "Төгсөх шалгалт", icon: Medal },
    { id: "payments", label: "Төлбөрүүд", icon: CreditCard },
    { id: "achievements", label: "Амжилтууд", icon: Medal },
    { id: "notifications", label: "Мэдэгдэл", icon: Bell },
    { id: "reports", label: "Тайлан", icon: BarChart3 },
    { id: "settings", label: "Тохиргоо", icon: Settings },
  ]

  const mainItems = menuItems.slice(0, 9)
  const systemItems = menuItems.slice(9)

  return (
    <aside className="w-64 bg-card border-r border-border h-screen sticky top-0 flex flex-col">
      {/* Logo */}
      <div className="p-5 border-b border-border">
        <Logo />
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        <p className="px-3 py-2 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Үндсэн цэс</p>
        {mainItems.map((item) => {
          const Icon = item.icon
          const isActive = activeSection === item.id

          return (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
              {isActive && <span className="ml-auto w-1.5 h-1.5 bg-primary-foreground rounded-full" />}
            </button>
          )
        })}

        <div className="my-4 border-t border-border" />

        <p className="px-3 py-2 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Систем</p>
        {systemItems.map((item) => {
          const Icon = item.icon
          const isActive = activeSection === item.id

          return (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
          <p className="text-xs font-medium text-foreground">DriveReady Pro</p>
          <p className="text-[10px] text-muted-foreground mt-0.5">v2.4.1 - Байгууллагын хувилбар</p>
        </div>
      </div>
    </aside>
  )
}
