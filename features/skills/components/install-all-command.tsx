"use client"

import { useState } from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { copyText } from "@/lib/copy"

export function InstallAllCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await copyText(command)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      onClick={handleCopy}
      className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-md border border-line bg-foreground/[0.03] px-4 py-3 text-left font-mono text-sm text-foreground/80 transition-[color,border-color,transform] duration-200 hover:border-foreground/20 hover:text-foreground active:scale-[0.99]"
      aria-label="Copy install-all command"
    >
      <span className="truncate">
        <span className="select-none text-brand">$ </span>
        {command}
      </span>
      <span className="flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground group-hover:text-foreground">
        {copied ? (
          <>
            <CheckIcon className="h-3.5 w-3.5 text-success" />
            Copied
          </>
        ) : (
          <>
            <CopyIcon className="h-3.5 w-3.5" />
            Copy
          </>
        )}
      </span>
      <span className="sr-only" aria-live="polite">{copied ? "Copied" : ""}</span>
    </button>
  )
}
