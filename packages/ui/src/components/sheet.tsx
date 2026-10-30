"use client"

import * as React from "react"
import { Dialog } from "@base-ui/react/dialog"

import { cn } from "cn"

function Sheet({ ...props }: React.ComponentProps<typeof Dialog.Root>) {
  return <Dialog.Root data-slot="sheet" {...props} />
}

function SheetTrigger({
  className,
  ...props
}: React.ComponentProps<typeof Dialog.Trigger>) {
  return (
    <Dialog.Trigger
      data-slot="sheet-trigger"
      className={cn("outline-none", className)}
      {...props}
    />
  )
}

function SheetContent({
  className,
  side = "inline-start",
  ...props
}: React.ComponentProps<typeof Dialog.Popup> & {
  side?: "inline-start" | "inline-end"
}) {
  return (
    <Dialog.Portal>
      <Dialog.Backdrop className="fixed inset-0 z-50 bg-foreground/20" />
      <Dialog.Viewport className="fixed inset-0 z-50 flex">
        <Dialog.Popup
          data-slot="sheet-content"
          className={cn(
            "bg-background flex h-full w-4/5 max-w-sm flex-col gap-6 border-border p-6 shadow-lg outline-none",
            side === "inline-start" ? "me-auto border-e" : "ms-auto border-s",
            className,
          )}
          {...props}
        />
      </Dialog.Viewport>
    </Dialog.Portal>
  )
}

function SheetClose({
  className,
  ...props
}: React.ComponentProps<typeof Dialog.Close>) {
  return (
    <Dialog.Close
      data-slot="sheet-close"
      className={cn("outline-none", className)}
      {...props}
    />
  )
}

export { Sheet, SheetContent, SheetClose, SheetTrigger }
