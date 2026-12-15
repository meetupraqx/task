import type { CSSProperties } from 'react'

/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

/** Inline style that sets the entrance delay read by the .anim-* classes. */
export function delay(ms: number): CSSProperties {
  return { '--delay': `${ms}ms` } as CSSProperties
}
