"use client"

export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold">
        D
      </div>
      <div>
        <p className="font-bold text-foreground">DriveReady</p>
        <p className="text-xs text-muted-foreground">Админ</p>
      </div>
    </div>
  )
}
