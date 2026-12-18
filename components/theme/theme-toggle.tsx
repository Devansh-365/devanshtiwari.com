"use client"

import * as React from "react"
import { createPortal, flushSync } from "react-dom"
import { usePathname } from "next/navigation"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import type { SymbioteHandle } from "@/components/effects/symbiote/symbiote"

/*
 * Theme switch driven by Symbiote (MIT, Vishal Kaithoju), the Venom style
 * sweep from Fold. next-themes stays the source of truth: Symbiote animates,
 * flips `.dark` and `data-theme` on <html> when the sweep settles, and the
 * observer below hands that value to setTheme so it persists.
 *
 * The header is its own stacking context, so the real button sits under the
 * sweep canvases. While they are on screen a pointer-transparent copy of the
 * button is drawn above them, keeping the white ring and icon visible on
 * every frame. Clicks fall through it to the real button.
 */

const CANVAS = "canvas[data-symbiote]"

type Ghost = { top: number; left: number; size: number; focus: boolean }

function Face() {
  return (
    <>
      <svg className="symbiote-ring" aria-hidden="true" viewBox="0 0 38 38">
        <circle cx="19" cy="19" r="18" />
      </svg>
      <Moon className="symbiote-moon" aria-hidden="true" size={16} strokeWidth={2} absoluteStrokeWidth />
      <Sun className="symbiote-sun" aria-hidden="true" size={16} strokeWidth={2} absoluteStrokeWidth />
    </>
  )
}

// Same trick as next-themes' disableTransitionOnChange, so colors snap in the
// frame the canvases leave instead of fading from the old theme.
function freezeTransitions() {
  const style = document.createElement("style")
  style.textContent = "*,*::before,*::after{transition:none!important}"
  document.head.appendChild(style)
  window.getComputedStyle(document.body)
  setTimeout(() => style.remove(), 1)
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const pathname = usePathname()
  const buttonRef = React.useRef<HTMLButtonElement>(null)
  const resolvedRef = React.useRef(resolvedTheme)
  const setThemeRef = React.useRef(setTheme)
  const armed = React.useRef(false)
  const [pressed, setPressed] = React.useState<boolean | null>(null)
  const [ghost, setGhost] = React.useState<Ghost | null>(null)

  React.useEffect(() => {
    setThemeRef.current = setTheme
  }, [setTheme])

  React.useEffect(() => {
    resolvedRef.current = resolvedTheme
    // Theme changes from elsewhere (command menu, other tabs, the OS) keep
    // the button state honest. Symbiote reads data-theme for its direction.
    const button = buttonRef.current
    if (button && resolvedTheme && !document.querySelector(CANVAS)) {
      button.setAttribute("aria-pressed", String(resolvedTheme === "dark"))
    }
  }, [resolvedTheme])

  // Mount Symbiote client side only. Re-mounting per route finishes any
  // sweep in flight and removes its canvases before the next page shows.
  React.useEffect(() => {
    const button = buttonRef.current
    if (!button) return
    const root = document.documentElement
    let cancelled = false
    let handle: SymbioteHandle | null = null

    const handoff = () => {
      if (!armed.current) return
      armed.current = false
      const value = root.dataset.theme
      if ((value === "dark" || value === "light") && value !== resolvedRef.current) {
        freezeTransitions()
        setThemeRef.current(value)
      }
    }
    const arm = () => {
      armed.current = true
    }

    const themeObserver = new MutationObserver(handoff)
    themeObserver.observe(root, { attributes: true, attributeFilter: ["data-theme"] })

    const pressedObserver = new MutationObserver(() => {
      setPressed(button.getAttribute("aria-pressed") === "true")
    })
    pressedObserver.observe(button, { attributes: true, attributeFilter: ["aria-pressed"] })

    const canvasObserver = new MutationObserver(() => {
      const running = !!document.querySelector(`body > ${CANVAS}`)
      flushSync(() =>
        setGhost((current) => {
          if (!running) return null
          if (current) return current
          const r = button.getBoundingClientRect()
          return { top: r.top, left: r.left, size: r.width, focus: button.matches(":focus-visible") }
        })
      )
    })
    canvasObserver.observe(document.body, { childList: true })

    button.addEventListener("click", arm)
    import("@/components/effects/symbiote/symbiote").then(({ symbiote }) => {
      if (cancelled) return
      handle = symbiote(button, { storageKey: null, darkClass: "dark" })
      setPressed(button.getAttribute("aria-pressed") === "true")
    })

    return () => {
      cancelled = true
      button.removeEventListener("click", arm)
      handle?.destroy()
      themeObserver.takeRecords()
      handoff()
      themeObserver.disconnect()
      pressedObserver.disconnect()
      canvasObserver.disconnect()
      setGhost(null)
    }
  }, [pathname])

  const label =
    pressed === null ? "Toggle theme" : pressed ? "Switch to light theme" : "Switch to dark theme"

  return (
    <>
      <button ref={buttonRef} type="button" className="symbiote-btn" aria-label={label}>
        <Face />
      </button>
      {ghost &&
        createPortal(
          <span
            aria-hidden="true"
            className="symbiote-btn symbiote-ghost"
            data-pressed={String(pressed)}
            data-focus={ghost.focus || undefined}
            style={{ top: ghost.top, left: ghost.left, width: ghost.size, height: ghost.size }}
          >
            <Face />
          </span>,
          document.body
        )}
    </>
  )
}
