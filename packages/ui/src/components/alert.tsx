import * as React from "react"

import { cn } from "cn"

function Alert({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "relative w-full rounded-lg border border-border p-4 text-sm",
        className,
      )}
      role="alert"
      {...props}
    />
  )
}

export { Alert }
