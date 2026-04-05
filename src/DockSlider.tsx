"use client"

interface DockSliderProps {
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  /** Accent color for the range thumb. Default: white */
  accent?: string
  /** Width of the range input in px. Default: 100 */
  width?: number
  /** Show the current value. Default: true */
  showValue?: boolean
  /** Format the displayed value. Default: String(value) */
  formatValue?: (value: number) => string
  className?: string
}

export function DockSlider({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  accent,
  width = 100,
  showValue = true,
  formatValue,
  className,
}: DockSliderProps) {
  return (
    <div className={`dock-slider ${className ?? ""}`}>
      <span>{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{
          width,
          ...(accent ? { accentColor: accent } : {}),
        }}
      />
      {showValue && <span>{formatValue ? formatValue(value) : value}</span>}
    </div>
  )
}
