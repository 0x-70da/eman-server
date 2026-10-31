"use client"

import { Toaster as Sonner, toast } from "sonner"

function Toaster() {
  return <Sonner dir="rtl" position="top-left" />
}

export { Toaster, toast }
