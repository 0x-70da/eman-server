"use client"

import * as React from "react"
import { Dialog } from "@base-ui/react/dialog"

import { cn } from "cn"

function AlertDialog(props: React.ComponentProps<typeof Dialog.Root>) {
  return <Dialog.Root {...props} />
}

function AlertDialogTrigger(props: React.ComponentProps<typeof Dialog.Trigger>) {
  return <Dialog.Trigger {...props} />
}

function AlertDialogContent({
  className,
  ...props
}: React.ComponentProps<typeof Dialog.Popup>) {
  return (
    <Dialog.Portal>
      <Dialog.Backdrop className="fixed inset-0 z-50 bg-foreground/20" />
      <Dialog.Viewport className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <Dialog.Popup
          className={cn(
            "w-full max-w-md rounded-lg border border-border bg-background p-6 shadow-lg",
            className,
          )}
          {...props}
        />
      </Dialog.Viewport>
    </Dialog.Portal>
  )
}

function AlertDialogTitle(props: React.ComponentProps<typeof Dialog.Title>) {
  return <Dialog.Title className="text-lg font-semibold" {...props} />
}

function AlertDialogDescription(
  props: React.ComponentProps<typeof Dialog.Description>,
) {
  return (
    <Dialog.Description
      className="mt-2 text-sm text-muted-foreground"
      {...props}
    />
  )
}

function AlertDialogClose(props: React.ComponentProps<typeof Dialog.Close>) {
  return <Dialog.Close {...props} />
}

export {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogClose,
}
