"use client";

/**
 * Rare UI — Gooey Nav
 * Source: https://github.com/swamimalode07/rare-ui/blob/main/components/ui/gooey-nav.tsx
 * Documentation: https://www.rareui.com/components/gooeynav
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

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

// the duration picker's spring, damped so nothing overshoots
const SPRING = { type: "spring", stiffness: 200, damping: 28, mass: 1 } as const;

// the neck has thinned to nothing by the time the gap is this far open
const NECK_BREAK = 0.22;

// nominal viewBox height; the svg stretches to whatever the tile actually is
const NECK_H = 100;

const FADE_IN = "transition-colors duration-[400ms]";
const FADE_OUT = "transition-colors duration-0";

const BAR = "bg-[#F7F7F7]";
const BAR_TEXT = "text-[#F7F7F7]";

const SIZES = {
  xs: {
    label: "gap-1 px-2.5 py-1.5 text-[11.5px] leading-4 [&_svg]:size-[11px]",
    radius: 8,
    separation: 10,
  },
  sm: {
    label: "gap-1.5 px-3.5 py-2 text-xs leading-4 [&_svg]:size-3",
    radius: 10,
    separation: 12,
  },
  md: {
    label: "gap-2 px-5 py-2.5 text-sm leading-5 [&_svg]:size-3.5",
    radius: 12,
    separation: 16,
  },
  lg: {
    label: "gap-2.5 px-6 py-3 text-base leading-6 [&_svg]:size-4",
    radius: 14,
    separation: 20,
  },
} as const;

export type GooeyNavSize = keyof typeof SIZES;

type NavItem = {
  label: string;
  href?: string;
  icon?: ReactNode;
  id?: string;
  ariaControls?: string;
};

export type GooeyNavItem = string | NavItem;

const toItem = (item: GooeyNavItem): NavItem =>
  typeof item === "string" ? { label: item } : item;

export type GooeyNavProps = Omit<ComponentProps<"div">, "onChange"> & {
  items: GooeyNavItem[];
  value?: number;
  defaultValue?: number;
  onChange?: (index: number) => void;
  size?: GooeyNavSize;
  activeColor?: string;
  inactiveColor?: string;
  activeLabelColor?: string;
  separation?: number;
  radius?: number;
};

// two concave curves pinching toward the middle, drawn in the gap the tiles leave
function neckPath(gap: number, span: number) {
  // a NaN or negative span would otherwise emit a path full of NaN coordinates
  if (!Number.isFinite(gap) || !Number.isFinite(span) || gap <= 0 || span <= 0) {
    return "";
  }
  const waist = NECK_H * (1 - gap / (span * NECK_BREAK));
  if (waist <= 0) return "";
  const start = span - gap;
  const mid = start + gap / 2;
  return `M${start} 0 Q${mid} ${NECK_H - waist} ${span} 0 L${span} ${NECK_H} Q${mid} ${waist} ${start} ${NECK_H} Z`;
}

type SegmentProps = {
  gap: number;
  span: number;
  hasSeam: boolean;
  openLeft: boolean;
  openRight: boolean;
  leftFill: string;
  rightFill: string;
  reduced: boolean;
  radii: Record<string, number>;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

function Segment({
  gap,
  span,
  hasSeam,
  openLeft,
  openRight,
  leftFill,
  rightFill,
  reduced,
  radii,
  className,
  style,
  children,
}: SegmentProps) {
  const marginLeft = useSpring(gap, SPRING);
  const gradientId = `gooey-neck-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    if (reduced) marginLeft.jump(gap);
    else marginLeft.set(gap);
  }, [gap, marginLeft, reduced]);

  const d = useTransform(marginLeft, (g) => neckPath(g, span));

  return (
    <motion.li
      data-slot="gooey-nav-segment"
      data-open-left={openLeft}
      data-open-right={openRight}
      role="presentation"
      className={cn("relative", className)}
      style={{ ...style, marginLeft }}
      initial={false}
      animate={radii}
      transition={reduced ? { duration: 0 } : SPRING}
    >
      {hasSeam && (
        <svg
          aria-hidden="true"
          width={span}
          viewBox={`0 0 ${span} ${NECK_H}`}
          preserveAspectRatio="none"
          className={cn(
            "pointer-events-none absolute top-0 right-full h-full",
            BAR_TEXT,
          )}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" x2="1">
              <stop offset="0" stopColor={leftFill} />
              <stop offset="1" stopColor={rightFill} />
            </linearGradient>
          </defs>
          <motion.path d={d} fill={`url(#${gradientId})`} />
        </svg>
      )}
      {children}
    </motion.li>
  );
}

type NavLabelProps = NavItem & {
  isActive: boolean;
  size: GooeyNavSize;
  activeLabelColor: string;
  onSelect: () => void;
  tabIndex?: number;
  onKeyDown?: (e: KeyboardEvent<HTMLButtonElement>) => void;
};

function NavLabel({
  label,
  href,
  icon,
  id,
  ariaControls,
  isActive,
  size,
  activeLabelColor,
  onSelect,
  tabIndex,
  onKeyDown,
}: NavLabelProps) {
  const commonClass = cn(
    "flex cursor-pointer items-center whitespace-nowrap font-medium [&_svg]:shrink-0",
    isActive ? FADE_IN : FADE_OUT,
    SIZES[size].label,
    !isActive && "text-[#666666]",
  );

  return href ? (
    <Link
      href={href}
      id={id}
      data-slot="gooey-nav-item"
      data-active={isActive}
      aria-current={isActive ? "page" : undefined}
      className={commonClass}
      style={isActive ? { color: activeLabelColor } : undefined}
      onClick={onSelect}
    >
      {icon}
      {label}
    </Link>
  ) : (
    <button
      type="button"
      id={id}
      role="tab"
      aria-selected={isActive}
      aria-controls={ariaControls}
      tabIndex={tabIndex}
      data-slot="gooey-nav-item"
      data-active={isActive}
      className={commonClass}
      style={isActive ? { color: activeLabelColor } : undefined}
      onClick={onSelect}
      onKeyDown={onKeyDown}
    >
      {icon}
      {label}
    </button>
  );
}

export function GooeyNav({
  items,
  value,
  defaultValue = 0,
  onChange,
  size = "sm",
  activeColor = "#111111",
  inactiveColor = "#F7F7F7",
  activeLabelColor = "#FFFFFF",
  separation,
  radius,
  className,
  ...props
}: GooeyNavProps) {
  const pathname = usePathname();
  const reduced = useReducedMotion() ?? false;
  const listRef = useRef<HTMLUListElement>(null);

  const routeIndex = items.findIndex((item) => toItem(item).href === pathname);
  const [uncontrolled, setUncontrolled] = useState(() =>
    routeIndex === -1 ? defaultValue : routeIndex,
  );
  const [seenRoute, setSeenRoute] = useState(routeIndex);

  if (routeIndex !== seenRoute) {
    setSeenRoute(routeIndex);
    if (routeIndex !== -1 && value === undefined) setUncontrolled(routeIndex);
  }

  const active = value ?? uncontrolled;
  const span = separation ?? SIZES[size].separation;
  const corner = radius ?? SIZES[size].radius;

  const open = (seam: number) =>
    seam === 0 ||
    seam === items.length ||
    seam - 1 === active ||
    seam === active;

  const fill = (i: number) => (i === active ? activeColor : inactiveColor);

  const selectIndex = (nextIndex: number, focusTab = false) => {
    if (value === undefined) setUncontrolled(nextIndex);
    onChange?.(nextIndex);
    if (focusTab && listRef.current) {
      const buttons = listRef.current.querySelectorAll<HTMLElement>(
        '[data-slot="gooey-nav-item"]',
      );
      buttons[nextIndex]?.focus();
    }
  };

  return (
    <div
      data-slot="gooey-nav"
      role="tablist"
      className={cn("inline-block", className)}
      {...props}
    >
      <ul ref={listRef} className="flex items-center" role="presentation">
        {items.map((item, i) => {
          const navItem = toItem(item);
          const isActive = i === active;

          return (
            <Segment
              key={`${i}-${navItem.label}`}
              gap={i === 0 ? 0 : open(i) ? span : -1}
              span={span}
              hasSeam={i > 0}
              openLeft={open(i)}
              openRight={open(i + 1)}
              leftFill={fill(i - 1)}
              rightFill={fill(i)}
              reduced={reduced}
              radii={{
                borderTopLeftRadius: open(i) ? corner : 0,
                borderBottomLeftRadius: open(i) ? corner : 0,
                borderTopRightRadius: open(i + 1) ? corner : 0,
                borderBottomRightRadius: open(i + 1) ? corner : 0,
              }}
              className={cn(BAR, isActive ? FADE_IN : FADE_OUT)}
              style={{
                backgroundColor: isActive ? activeColor : inactiveColor,
              }}
            >
              <NavLabel
                {...navItem}
                isActive={isActive}
                size={size}
                activeLabelColor={activeLabelColor}
                onSelect={() => selectIndex(i, false)}
                tabIndex={isActive ? 0 : -1}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") {
                    e.preventDefault();
                    selectIndex((i + 1) % items.length, true);
                  } else if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    selectIndex((i - 1 + items.length) % items.length, true);
                  } else if (e.key === "Home") {
                    e.preventDefault();
                    selectIndex(0, true);
                  } else if (e.key === "End") {
                    e.preventDefault();
                    selectIndex(items.length - 1, true);
                  }
                }}
              />
            </Segment>
          );
        })}
      </ul>
    </div>
  );
}
export default GooeyNav;
