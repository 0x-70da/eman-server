"use client"

import * as React from "react"
import {
  Controller,
  FormProvider,
  useFormContext,
  type ControllerProps,
  type FieldPath,
  type FieldValues,
} from "react-hook-form"

import { cn } from "cn"

const Form = FormProvider

function FormField<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>(props: ControllerProps<TFieldValues, TName>) {
  return <Controller {...props} />
}

function FormItem({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("space-y-2", className)} {...props} />
}

function FormLabel({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      className={cn("text-sm font-medium leading-none", className)}
      {...props}
    />
  )
}

function FormControl({
  children,
}: {
  children: React.ReactElement<{
    name?: string
    "aria-invalid"?: boolean
  }>
}) {
  const { getFieldState, formState } = useFormContext()
  const fieldName = children.props.name
  const fieldState = fieldName
    ? getFieldState(fieldName, formState)
    : undefined

  return React.cloneElement(children, {
    "aria-invalid": fieldState?.invalid || undefined,
  })
}

function FormMessage({ className, ...props }: React.ComponentProps<"p">) {
  const { getFieldState, formState } = useFormContext()
  const fieldName = props.id
  const message = fieldName
    ? getFieldState(fieldName, formState).error?.message
    : undefined

  if (!message) return null

  return (
    <p
      className={cn("text-sm font-medium text-destructive", className)}
      {...props}
    >
      {message}
    </p>
  )
}

export { Form, FormControl, FormField, FormItem, FormLabel, FormMessage }
