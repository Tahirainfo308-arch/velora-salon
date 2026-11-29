import { createElement, forwardRef, useEffect, useState } from 'react'
import { cn } from '@/utils/cn'

const motionProps = new Set([
  'initial',
  'animate',
  'exit',
  'transition',
  'variants',
  'whileHover',
  'whileTap',
  'whileInView',
  'whileFocus',
  'viewport',
  'layout',
  'layoutId',
  'drag',
  'dragConstraints',
  'onAnimationComplete',
  'custom',
])

function motionStyle(initial, transition) {
  const style = {}
  const source = initial || {}

  if (typeof source.y === 'number') style['--motion-y'] = `${source.y}px`
  if (typeof source.x === 'number') style['--motion-x'] = `${source.x}px`
  if (typeof source.scale === 'number') style['--motion-scale'] = String(source.scale)
  if (transition && typeof transition.delay === 'number') style.animationDelay = `${transition.delay}s`
  if (transition && typeof transition.duration === 'number') {
    style.animationDuration = `${transition.duration}s`
  }

  return style
}

function createMotionComponent(tag) {
  return forwardRef(function MotionComponent(
    { initial, animate, exit, transition, className, style, ...props },
    ref,
  ) {
    const cleanProps = {}
    Object.keys(props).forEach((key) => {
      if (!motionProps.has(key)) cleanProps[key] = props[key]
    })

    const shouldAnimate = Boolean(initial || animate || exit || props.whileInView)

    return createElement(tag, {
      ...cleanProps,
      ref,
      className: cn(shouldAnimate && 'motion-fade', className),
      style: { ...motionStyle(initial, transition), ...style },
    })
  })
}

const componentCache = {}

export const motion = new Proxy(componentCache, {
  get(cache, tag) {
    if (!cache[tag]) cache[tag] = createMotionComponent(tag)
    return cache[tag]
  },
})

export function AnimatePresence({ children }) {
  return children
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const query = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!query) return undefined
    const handleChange = () => setReduced(query.matches)
    query.addEventListener?.('change', handleChange)
    return () => query.removeEventListener?.('change', handleChange)
  }, [])

  return reduced
}
