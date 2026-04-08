"use client"

import { useState } from "react"
import { InstructorNavigation } from "./instructor-navigation"
import { InstructorHomeScreen } from "./screens/instructor-home-screen"
import { InstructorScheduleScreen } from "./screens/instructor-schedule-screen"
import { InstructorStudentsScreen } from "./screens/instructor-students-screen"
import { InstructorReportScreen } from "./screens/instructor-report-screen"
import { InstructorProfileScreen } from "./screens/instructor-profile-screen"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export function InstructorShell() {
  const [activeTab, setActiveTab] = useState("home")
  const [demoMessage, setDemoMessage] = useState<string | null>(null)

  const renderScreen = () => {
    switch (activeTab) {
      case "home":
        return <InstructorHomeScreen onNavigate={setActiveTab} onNotify={setDemoMessage} />
      case "schedule":
        return <InstructorScheduleScreen onNavigate={setActiveTab} onNotify={setDemoMessage} />
      case "students":
        return <InstructorStudentsScreen onNotify={setDemoMessage} />
      case "reports":
        return <InstructorReportScreen onNotify={setDemoMessage} />
      case "profile":
        return <InstructorProfileScreen onNotify={setDemoMessage} />
      default:
        return <InstructorHomeScreen onNavigate={setActiveTab} onNotify={setDemoMessage} />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-accent/5 via-background to-muted/30 flex items-center justify-center p-4">
      {/* Phone Frame */}
      <div className="relative w-full max-w-[390px]">
        {/* Phone Bezel */}
        <div className="absolute inset-0 bg-slate-800 rounded-[3rem] -m-3 shadow-2xl" />
        
        {/* Phone Screen */}
        <div className="relative bg-card rounded-[2.5rem] overflow-hidden shadow-inner border-8 border-slate-800">
          {/* Dynamic Island */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-7 bg-slate-900 rounded-full z-50" />
          
          {/* Screen Content */}
          <div className="h-[780px] overflow-y-auto overflow-x-hidden scrollbar-hide pt-10">
            {renderScreen()}
          </div>
          
          {/* Bottom Navigation */}
          <InstructorNavigation activeTab={activeTab} onTabChange={setActiveTab} />
          
          {/* Home Indicator */}
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-600/40 rounded-full" />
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
