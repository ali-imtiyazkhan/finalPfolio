import { useState } from "react"
import { debounce } from "@/lib/utils"
import { useIsoMorphicEffect } from "./uselsoMorphicEffict"

export type StackOffset = {
  x: number // centre of the hero target, relative to the card's own centre
  y: number
  s: number // scale that makes the card as wide as the hero target
  width: number // hero target width in px
}

/** Measures how far each grid card sits from the hero target. `cardIds` must be a stable array. */
export function useOffset(cardIds: string[]) {
  const [offsets, setOffsets] = useState<Record<string, StackOffset>>({})

  useIsoMorphicEffect(() => {
    const calc = () => {
      const hero = document.querySelector("[data-stack-target-id]")?.getBoundingClientRect()
      if (!hero?.width) return
      const next: Record<string, StackOffset> = {}
      for (const id of cardIds) {
        const card = document.querySelector(`[data-grid-id="${id}"]`)?.getBoundingClientRect()
        if (!card?.width) continue
        next[id] = {
          x: hero.left + hero.width / 2 - (card.left + card.width / 2),
          y: hero.top + hero.height / 2 - (card.top + card.height / 2),
          s: hero.width / card.width,
          width: hero.width,
        }
      }
      setOffsets(next)
    }

    const debouncedCalc = debounce(calc, 60)
    const ro = new ResizeObserver(debouncedCalc)
    ro.observe(document.documentElement)
    calc()
    return () => ro.disconnect()
  }, [cardIds])

  return offsets
}
