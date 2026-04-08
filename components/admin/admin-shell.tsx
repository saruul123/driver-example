"use client"

import { useState } from "react"
import { AdminSidebar } from "./admin-sidebar"
import { AdminHeader } from "./admin-header"
import { AdminDashboardPage } from "./admin-dashboard-page"
import { AdminStudentsPage } from "./admin-students-page"
import { AdminInstructorsPage } from "./admin-instructors-page"
import { AdminFinalExamsPage } from "./admin-final-exams-page"
import { AdminBranchesPage } from "./admin-branches-page"
import { AdminCoursesPage } from "./admin-courses-page"
import { AdminLessonsPage } from "./admin-lessons-page"
import { AdminTheoryPage } from "./admin-theory-page"
import { AdminTestsPage } from "./admin-tests-page"
import { AdminPaymentsPage } from "./admin-payments-page"
import { AdminAchievementsPage } from "./admin-achievements-page"
import { AdminNotificationsPage } from "./admin-notifications-page"
import { AdminReportsPage } from "./admin-reports-page"
import { AdminSettingsPage } from "./admin-settings-page"

export function AdminShell() {
  const [activeSection, setActiveSection] = useState("dashboard")

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return <AdminDashboardPage onNavigate={setActiveSection} />
      case "students":
        return <AdminStudentsPage />
      case "instructors":
        return <AdminInstructorsPage />
      case "branches":
        return <AdminBranchesPage />
      case "courses":
        return <AdminCoursesPage />
      case "lessons":
        return <AdminLessonsPage />
      case "theory":
        return <AdminTheoryPage />
      case "tests":
        return <AdminTestsPage />
      case "final-exams":
        return <AdminFinalExamsPage />
      case "payments":
        return <AdminPaymentsPage />
      case "achievements":
        return <AdminAchievementsPage />
      case "notifications":
        return <AdminNotificationsPage />
      case "reports":
        return <AdminReportsPage onNavigate={setActiveSection} />
      case "settings":
        return <AdminSettingsPage />
      default:
        return <AdminDashboardPage onNavigate={setActiveSection} />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <AdminSidebar activeSection={activeSection} onSectionChange={setActiveSection} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <AdminHeader onOpenNotifications={() => setActiveSection("notifications")} />

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  )
}
