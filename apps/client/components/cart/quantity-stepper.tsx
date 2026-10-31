"use client"

import { Minus, Plus } from "lucide-react"

import { Button } from "@workspace/ui/components/button"

import { cn } from "@/lib/utils"

type QuantityStepperProps = {
  value: number
  min: number
  max: number
  onChange: (value: number) => void
  disabled?: boolean
  size?: "default" | "sm"
}

export function QuantityStepper({
  value,
  min,
  max,
  onChange,
  disabled = false,
  size = "default",
}: QuantityStepperProps) {
  const isDecreaseDisabled = disabled || value <= min
  const isIncreaseDisabled = disabled || value >= max

  return (
    <div className="flex items-center gap-1">
      <Button
        aria-label="زيادة الكمية"
        disabled={isIncreaseDisabled}
        onClick={() => onChange(Math.min(value + 1, max))}
        size={size === "sm" ? "icon-sm" : "icon"}
        type="button"
        variant="outline"
      >
        <Plus />
      </Button>
      <span
        aria-label="الكمية"
        aria-live="polite"
        className={cn(
          "min-w-8 text-center",
          size === "sm" && "min-w-6 text-sm",
        )}
      >
        {new Intl.NumberFormat("ar-EG").format(value)}
      </span>
      <Button
        aria-label="إنقاص الكمية"
        disabled={isDecreaseDisabled}
        onClick={() => onChange(Math.max(value - 1, min))}
        size={size === "sm" ? "icon-sm" : "icon"}
        type="button"
        variant="outline"
      >
        <Minus />
      </Button>
    </div>
  )
}
