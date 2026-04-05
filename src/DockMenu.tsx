"use client"

import { type ReactNode } from "react"

interface DockMenuProps {
  children: ReactNode
  /** Use "sm" for secondary/smaller menus. Default: "md" */
  size?: "sm" | "md"
  className?: string
}

export function DockMenu({ children, size = "md", className }: DockMenuProps) {
  return (
    <menu
      className={`dock-menu ${size === "sm" ? "dock-menu-sm" : ""} ${className ?? ""}`}
    >
      {children}
    </menu>
  )
}
