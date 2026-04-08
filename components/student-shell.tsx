"use client"

import { useState } from "react"
import { BottomNavigation } from "./bottom-navigation"
import { HomeScreen } from "./screens/home-screen"
import { LessonsScreen } from "./screens/lessons-screen"
import { BookScreen } from "./screens/book-screen"
import { TheoryScreen } from "./screens/theory-screen"
import { ProfileScreen } from "./screens/profile-screen"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export function StudentShell() {
  const [activeTab, setActiveTab] = useState("home")
  const [demoMessage, setDemoMessage] = useState<string | null>(null)

  const renderScreen = () => {
    switch (activeTab) {
      case "home":
        return <HomeScreen onNavigate={setActiveTab} onNotify={setDemoMessage} />
      case "lessons":
        return <LessonsScreen onNavigate={setActiveTab} onNotify={setDemoMessage} />
      case "book":
        return <BookScreen onBooked={(message) => {
          setDemoMessage(message)
          setActiveTab("lessons")
        }} />
      case "theory":
        return <TheoryScreen onNotify={setDemoMessage} />
      case "profile":
        return <ProfileScreen onNavigate={setActiveTab} onNotify={setDemoMessage} />
      default:
        return <HomeScreen onNavigate={setActiveTab} onNotify={setDemoMessage} />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/30 flex items-center justify-center p-4">
      {/* Phone Frame */}
      <div className="relative w-full max-w-[390px]">
        {/* Phone Bezel */}
        <div className="absolute inset-0 bg-foreground/90 rounded-[3rem] -m-3 shadow-2xl" />
        
        {/* Phone Screen */}
        <div className="relative bg-card rounded-[2.5rem] overflow-hidden shadow-inner border-8 border-foreground/90">
          {/* Dynamic Island */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-7 bg-foreground rounded-full z-50" />
          
          {/* Screen Content */}
          <div className="h-[780px] overflow-y-auto overflow-x-hidden scrollbar-hide pt-10">
            {renderScreen()}
          </div>
          
          {/* Bottom Navigation */}
          <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
          
          {/* Home Indicator */}
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-foreground/40 rounded-full" />
        </div>
      </div>

      <Dialog open={!!demoMessage} onOpenChange={(open) => !open && setDemoMessage(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Demo мэдэгдэл</DialogTitle>
            <DialogDescription>{demoMessage}</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  )
}
