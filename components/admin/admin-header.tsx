"use client"

import { Bell, Search, LogOut } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"

interface AdminHeaderProps {
  onOpenNotifications: () => void
}

export function AdminHeader({ onOpenNotifications }: AdminHeaderProps) {
  return (
    <header className="bg-white dark:bg-slate-950 border-b border-border sticky top-0 z-40">
      <div className="h-16 flex items-center justify-between px-8">
        {/* Search */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Сурагч, багш, сургалт хайх..."
              className="pl-10"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-6 ml-6">
          {/* Alerts */}
          <button className="relative p-2 hover:bg-secondary rounded-lg transition-colors" onClick={onOpenNotifications}>
            <Bell className="w-5 h-5 text-foreground" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
          </button>

          {/* Admin Profile */}
          <div className="flex items-center gap-3 pl-6 border-l border-border">
            <div className="text-right">
              <p className="text-sm font-medium text-foreground">Админ</p>
              <p className="text-xs text-muted-foreground">Sarah Admin</p>
            </div>
            <Avatar className="w-10 h-10 border-2 border-primary">
              <AvatarImage src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop" />
              <AvatarFallback>SA</AvatarFallback>
            </Avatar>
            <button className="p-2 hover:bg-secondary rounded-lg transition-colors" onClick={() => window.alert("Demo хувилбар дээр гарах үйлдлийг баруун дээд булангийн 'Сонголт руу буцах' товчоор ашиглана уу.")}>
              <LogOut className="w-4 h-4 text-foreground" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
