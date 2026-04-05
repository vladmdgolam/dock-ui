"use client"

import { type ReactNode } from "react"

interface DockHintProps {
  children: ReactNode
  className?: string
}

export function DockHint({ children, className }: DockHintProps) {
  return <div className={`dock-hint ${className ?? ""}`}>{children}</div>
}
