"use client"

import { Home, Calendar, Users, BarChart3, User } from "lucide-react"

interface InstructorNavigationProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export function InstructorNavigation({ activeTab, onTabChange }: InstructorNavigationProps) {
  const tabs = [
    { id: "home", label: "Нүүр", icon: Home },
    { id: "schedule", label: "Хуваарь", icon: Calendar },
    { id: "students", label: "Сурагчид", icon: Users },
    { id: "reports", label: "Тайлан", icon: BarChart3 },
    { id: "profile", label: "Профайл", icon: User },
  ]

  return (
    <nav className="absolute bottom-0 left-0 right-0 bg-card/95 backdrop-blur-lg border-t border-border/50 px-2 py-2 pb-6 z-40">
      <div className="grid grid-cols-5 gap-1">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center gap-1 px-2 py-2 rounded-xl transition-all ${
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium leading-none">{tab.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
