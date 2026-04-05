"use client"

import { type ReactNode } from "react"
import { useAutoHide } from "./useAutoHide"

interface DockProps {
  children: ReactNode
  /** Auto-hide timeout in ms. 0 to disable. Default: 10000 */
  autoHide?: number
  /** z-index. Default: 9999 */
  zIndex?: number
  className?: string
}

export function Dock({ children, autoHide = 10000, zIndex = 9999, className }: DockProps) {
  const { visible, show } = useAutoHide({ timeout: autoHide })

  return (
    <div
      className={`dock-root ${className ?? ""}`}
      style={{ opacity: visible ? 1 : 0, zIndex }}
      onMouseEnter={show}
    >
      {children}
    </div>
  )
}
