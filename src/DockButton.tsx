"use client"

import { type ReactNode, type MouseEvent } from "react"

interface DockButtonProps {
  children: ReactNode
  /** Show as active/selected */
  active?: boolean
  /** Keyboard shortcut to display as badge */
  hotkey?: string
  /** Use "sm" for smaller variant. Default: "md" */
  size?: "sm" | "md"
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void
  disabled?: boolean
  title?: string
  className?: string
}

export function DockButton({
  children,
  active = false,
  hotkey,
  size = "md",
  onClick,
  disabled,
  title,
  className,
}: DockButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      title={title ?? (hotkey ? `${children} (${hotkey})` : undefined)}
      onClick={onClick}
      disabled={disabled}
      className={`dock-btn ${size === "sm" ? "dock-btn-sm" : ""} ${active ? "dock-btn-active" : ""} ${className ?? ""}`}
      style={disabled ? { opacity: 0.4, pointerEvents: "none" } : undefined}
    >
      <span className="dock-label">{children}</span>
      {hotkey && <kbd className="dock-kbd">{hotkey}</kbd>}
    </button>
  )
}
