"use client"

/**
 * Rare UI — Scroll Progress Indicator
 * Source: https://github.com/swamimalode07/rare-ui/blob/main/components/ui/scroll-progress.tsx
 * Documentation: https://www.rareui.com/components/scrollprogressindicator
 *
 * MIT + Commons Clause License Condition v1.0 + Attribution
 * Copyright (c) 2026 Swami Malode (https://rareui.com)
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy of
 * this software and associated documentation files (the "Software"), to deal in
 * the Software without restriction, including without limitation the rights to
 * use, copy, modify, merge, publish, and distribute the Software as part of an
 * application, website, or product, subject to the following conditions:
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 */

import * as React from "react"
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react"

import { cn } from "@/lib/utils"

export type ScrollProgressSection = { id: string; label: string }

const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const
const EASE_OUT = [0.22, 1, 0.36, 1] as const
const SIZE_SPRING = { type: "spring", bounce: 0.16, duration: 0.5 } as const
const LABEL_CROSSFADE = { duration: 0.22, ease: EASE_OUT } as const
const LAYER_FADE = { duration: 0.24, ease: EASE_IN_OUT } as const

const useIsoLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect

type Size = { width: number; height: number }

export type ScrollProgressProps = React.ComponentProps<"div"> & {
  sections?: ScrollProgressSection[]
  containerRef?: React.RefObject<HTMLElement | null>
  offset?: number
  inline?: boolean
}

const ScrollProgress = ({
  className,
  sections = [],
  containerRef,
  offset = 140,
  inline = false,
  ...props
}: ScrollProgressProps) => {
  const layoutId = React.useId()
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll(
    containerRef ? { container: containerRef } : undefined
  )
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  })
  const progress = reduceMotion ? scrollYProgress : smoothProgress

  const [activeId, setActiveId] = React.useState(sections[0]?.id)
  const [open, setOpen] = React.useState(false)
  const resting = className?.includes("is-resting") ?? false
  const [wasResting, setWasResting] = React.useState(resting)
  if (resting !== wasResting) {
    setWasResting(resting)
    if (resting) setOpen(false)
  }

  const scrollLock = React.useRef(false)
  const scrollLockTimer = React.useRef<ReturnType<typeof setTimeout>>(undefined)

  React.useEffect(() => {
    const scroller = containerRef?.current ?? window

    const update = () => {
      if (scrollLock.current) return
      const isAtBottom =
        !containerRef?.current &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 12
      if (isAtBottom && sections.length > 0) {
        setActiveId(sections[sections.length - 1]?.id)
        return
      }
      const anchor =
        (containerRef?.current?.getBoundingClientRect().top ?? 0) + offset
      const active = sections.findLast(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top
        return top !== undefined && top <= anchor
      })
      setActiveId(active?.id ?? sections[0]?.id)
    }

    update()
    scroller.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      scroller.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [sections, containerRef, offset])

  const label = sections.find((s) => s.id === activeId)?.label

  const collapsedRef = React.useRef<HTMLDivElement>(null)
  const openRef = React.useRef<HTMLDivElement>(null)
  const labelRef = React.useRef<HTMLSpanElement>(null)
  const rootRef = React.useRef<HTMLDivElement>(null)
  const restoreTriggerFocus = React.useRef(false)
  const menuId = `${layoutId}-sections`
  const focusActiveSection = React.useCallback((node: HTMLUListElement | null) => {
    if (node) {
      const active = node.querySelector<HTMLButtonElement>('[aria-current="location"]')
      ;(active ?? node.querySelector("button"))?.focus({ preventScroll: true })
    }
  }, [])
  const focusTrigger = React.useCallback((node: HTMLButtonElement | null) => {
    if (node && restoreTriggerFocus.current) {
      node.focus({ preventScroll: true })
      restoreTriggerFocus.current = false
    }
  }, [])

  const [collapsedSize, setCollapsedSize] = React.useState<Size>()
  const [openSize, setOpenSize] = React.useState<Size>()
  const [labelWidth, setLabelWidth] = React.useState<number>()

  useIsoLayoutEffect(() => {
    if (inline) return
    const measure = () => {
      if (labelRef.current) setLabelWidth(labelRef.current.offsetWidth)
      if (collapsedRef.current) {
        setCollapsedSize({
          width: collapsedRef.current.offsetWidth,
          height: collapsedRef.current.offsetHeight,
        })
      }
      if (openRef.current) {
        setOpenSize({
          width: openRef.current.offsetWidth,
          height: openRef.current.offsetHeight,
        })
      }
    }

    measure()
    const ro = new ResizeObserver(measure)
    if (labelRef.current) ro.observe(labelRef.current)
    if (collapsedRef.current) ro.observe(collapsedRef.current)
    if (openRef.current) ro.observe(openRef.current)
    document.fonts?.ready.then(measure).catch(() => {})
    return () => ro.disconnect()
  }, [sections, label, inline])

  React.useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        restoreTriggerFocus.current = true
        setOpen(false)
      }
    }
    document.addEventListener("pointerdown", onPointer)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("pointerdown", onPointer)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  React.useEffect(() => () => clearTimeout(scrollLockTimer.current), [])

  const selectSection = (id: string) => {
    scrollLock.current = true
    clearTimeout(scrollLockTimer.current)
    scrollLockTimer.current = setTimeout(
      () => {
        scrollLock.current = false
      },
      reduceMotion ? 0 : 900
    )

    setActiveId(id)
    setOpen(false)
    const target = document.getElementById(id)
    if (target) {
      if (inline && window.location.hash !== `#${id}`) {
        window.history.pushState(window.history.state, "", `#${id}`)
      }
      const hadTabIndex = target.hasAttribute("tabindex")
      if (!hadTabIndex) target.tabIndex = -1
      target.focus({ preventScroll: true })
      if (!hadTabIndex) target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true })
    }
    target?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    })
  }

  const size = open ? openSize : collapsedSize
  const radius = open ? 20 : (collapsedSize?.height ?? 36) / 2
  const squircle = "[corner-shape:squircle]"
  const layerTransition = reduceMotion ? { duration: 0 } : LAYER_FADE
  const labelTransition = reduceMotion ? { duration: 0 } : LABEL_CROSSFADE

  if (inline) {
    return (
      <div
        ref={rootRef}
        className={className}
        data-slot="scroll-progress"
        data-inline
        onKeyDown={(event) => {
          if (!open || event.key !== "Escape") return
          event.preventDefault()
          event.stopPropagation()
          setOpen(false)
          rootRef.current?.querySelector("button")?.focus()
        }}
        {...props}
      >
        <button
          type="button"
          data-slot="scroll-progress-trigger"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen(!open)}
        >
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <circle cx="12" cy="12" r="9" fill="none" stroke="var(--hp-border-strong)" strokeWidth="2" />
            <motion.circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" transform="rotate(-90 12 12)" style={{ pathLength: progress }} />
          </svg>
          Sections <span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
        <ul id={menuId} hidden={!open} aria-label="Jump to page section">
          {sections.map((section) => (
            <li key={section.id}>
              <button type="button" aria-current={section.id === activeId ? "location" : undefined}
                onClick={() => selectSection(section.id)}>{section.label}</button>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div
      ref={rootRef}
      data-slot="scroll-progress"
      onBlurCapture={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      className={cn("fixed bottom-6 left-1/2 z-50 -translate-x-1/2", className)}
      {...props}
    >
      <div className="pointer-events-none invisible absolute" aria-hidden="true">
        <div
          ref={collapsedRef}
          data-slot="scroll-progress-measure-trigger"
          className="inline-flex items-center gap-2.5 py-1.5 pl-2 pr-4"
        >
          <span className="h-5 w-5" />
          <span
            ref={labelRef}
            className="whitespace-nowrap text-sm font-medium leading-none"
          >
            {label}
          </span>
        </div>
        <div ref={openRef} data-slot="scroll-progress-measure-menu" className="w-max p-1.5">
          {sections.map((s) => (
            <div
              key={s.id}
              data-slot="scroll-progress-measure-item"
              className="flex items-center gap-3 px-3 py-2 text-sm font-medium leading-none"
            >
              <span className="h-1.5 w-1.5" />
              <span className="whitespace-nowrap">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {size && (
        <motion.div
          data-slot="scroll-progress-surface"
          className={cn(
            "absolute bottom-0 left-1/2 -translate-x-1/2 overflow-hidden border border-border/60 bg-background/70 shadow-lg backdrop-blur-md",
            squircle
          )}
          initial={false}
          animate={{
            width: size.width,
            height: size.height,
            borderRadius: radius,
          }}
          transition={reduceMotion ? { duration: 0 } : SIZE_SPRING}
        >
          <AnimatePresence initial={false} mode={reduceMotion ? "sync" : "wait"}>
            {open ? (
              <motion.ul
                ref={focusActiveSection}
                id={menuId}
                key="list"
                aria-label="Jump to page section"
                onKeyDown={(event) => {
                  const buttons = Array.from(event.currentTarget.querySelectorAll("button"))
                  const current = buttons.indexOf(document.activeElement as HTMLButtonElement)
                  let next: number
                  if (event.key === "ArrowDown") next = (current + 1) % buttons.length
                  else if (event.key === "ArrowUp") next = (current - 1 + buttons.length) % buttons.length
                  else if (event.key === "Home") next = 0
                  else if (event.key === "End") next = buttons.length - 1
                  else return
                  event.preventDefault()
                  buttons[next]?.focus()
                }}
                className="absolute inset-0 flex flex-col p-1.5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={layerTransition}
              >
                {sections.map((s, i) => {
                  const isActive = s.id === activeId
                  return (
                    <li key={s.id}>
                      <button
                        data-slot="scroll-progress-section"
                        type="button"
                        aria-current={isActive ? "location" : undefined}
                        onClick={() => selectSection(s.id)}
                        className={cn(
                          "relative flex w-full items-center gap-3 rounded-[14px] px-3 py-2 text-left text-sm font-medium leading-none transition-colors",
                          squircle,
                          isActive
                            ? "text-foreground"
                            : "text-foreground/55 hover:text-foreground/80"
                        )}
                      >
                        {isActive && (
                          <motion.span
                            layoutId={`${layoutId}-active`}
                            className={cn(
                              "absolute inset-0 rounded-[14px] bg-foreground/10",
                              squircle
                            )}
                            transition={
                              reduceMotion ? { duration: 0 } : SIZE_SPRING
                            }
                          />
                        )}
                        <motion.span
                          className={cn(
                            "relative h-1.5 w-1.5 shrink-0 rounded-full",
                            isActive ? "bg-foreground" : "bg-foreground/30"
                          )}
                          initial={
                            reduceMotion
                              ? false
                              : { opacity: 0, y: 3 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          transition={
                            reduceMotion
                              ? { duration: 0 }
                              : {
                                  duration: 0.24,
                                  ease: EASE_IN_OUT,
                                  delay: 0.03 + i * 0.02,
                                }
                          }
                        />
                        <motion.span
                          className="relative whitespace-nowrap"
                          initial={
                            reduceMotion
                              ? false
                              : { opacity: 0, y: 3 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          transition={
                            reduceMotion
                              ? { duration: 0 }
                              : {
                                  duration: 0.24,
                                  ease: EASE_IN_OUT,
                                  delay: 0.03 + i * 0.02,
                                }
                          }
                        >
                          {s.label}
                        </motion.span>
                      </button>
                    </li>
                  )
                })}
              </motion.ul>
            ) : (
              <motion.button
                ref={focusTrigger}
                data-slot="scroll-progress-trigger"
                key="pill"
                type="button"
                onClick={() => setOpen(true)}
                aria-label={`Current section: ${label ?? "Overview"}. Click to jump to section`}
                aria-expanded={open}
                aria-controls={menuId}
                className="absolute inset-0 flex items-center gap-2.5 py-1.5 pl-2 pr-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={layerTransition}
              >
                <span className="shrink-0">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 -rotate-90" aria-hidden="true">
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      fill="none"
                      strokeWidth="2.5"
                      className="stroke-foreground/15"
                    />
                    <motion.circle
                      cx="12"
                      cy="12"
                      r="10"
                      fill="none"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      className="stroke-foreground"
                      style={{ pathLength: progress }}
                    />
                  </svg>
                </span>

                <span
                  className="relative h-5 shrink-0"
                  style={{ width: labelWidth }}
                >
                  <AnimatePresence initial={false} mode={reduceMotion ? "sync" : "wait"}>
                    {label && (
                      <motion.span
                        key={activeId ?? label}
                        data-slot="scroll-progress-label"
                        className="absolute inset-y-0 left-0 flex items-center whitespace-nowrap text-sm font-medium leading-none text-foreground"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={labelTransition}
                      >
                        {label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  )
}

export { ScrollProgress }
export default ScrollProgress
