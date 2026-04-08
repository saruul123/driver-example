"use client"

import { Home, Calendar, BookOpen, User, Car } from "lucide-react"

interface BottomNavigationProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  const tabs = [
    { id: "home", icon: Home, label: "Нүүр" },
    { id: "lessons", icon: Calendar, label: "Хичээл" },
    { id: "book", icon: Car, label: "Захиалах" },
    { id: "theory", icon: BookOpen, label: "Онол" },
    { id: "profile", icon: User, label: "Профайл" },
  ]

  return (
    <nav className="absolute bottom-0 left-0 right-0 bg-card/95 backdrop-blur-lg border-t border-border/50 px-2 py-2 pb-6">
      <div className="flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          const isBookTab = tab.id === "book"
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all ${
                isBookTab 
                  ? "bg-primary text-primary-foreground -mt-8 px-5 py-3 shadow-xl shadow-primary/30 rounded-2xl hover:shadow-primary/40 hover:scale-105 active:scale-95"
                  : isActive
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
            >
              <Icon className={isBookTab ? "w-6 h-6" : "w-5 h-5"} strokeWidth={isActive ? 2.5 : 2} />
              <span className={`text-[10px] font-medium ${isBookTab ? "text-primary-foreground" : ""}`}>
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
