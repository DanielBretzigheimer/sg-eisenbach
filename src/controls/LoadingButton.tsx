import { useState, type MouseEvent } from "react"
import { Button, type ButtonProps } from "@mui/material"

export type LoadingButtonProps = Omit<ButtonProps, "action"> & {
  action: () => Promise<void> | void
}

export function LoadingButton({
  action,
  loading = false,
  onClick,
  ...props
}: LoadingButtonProps) {
  const [executing, setExecuting] = useState(false)

  async function handleClick(event: MouseEvent<HTMLButtonElement>) {
    onClick?.(event)

    const result = action()
    if (result && typeof (result as Promise<void>).then === "function") {
      setExecuting(true)
      try {
        await result
      } finally {
        setExecuting(false)
      }
    }
  }

  return (
    <Button
      {...props}
      loading={executing || Boolean(loading)}
      onClick={(event) => void handleClick(event)}
    />
  )
}
