"use client"
import { useEffect, useState } from "react"

export const CopyEmail: React.FC<{ email: string }> = ({ email }) => {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle")

  useEffect(() => {
    if (status === "idle") return
    const timer = setTimeout(() => setStatus("idle"), 2000)
    return () => clearTimeout(timer)
  }, [status])

  const copy = () =>
    navigator.clipboard.writeText(email).then(
      () => setStatus("copied"),
      () => setStatus("failed")
    )

  return (
    <button type="button" onClick={copy} className="btn-solid min-w-36">
      <span aria-live="polite">{status === "copied" ? "Copied" : status === "failed" ? "Couldn’t copy" : "Copy email"}</span>
    </button>
  )
}
