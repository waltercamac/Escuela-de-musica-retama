import { useEffect, useState } from "react"

/**
 * Hook personalizado para detectar si se cumple una media query.
 * @param query - Media query en formato CSS (ej. "(min-width: 768px)")
 * @returns booleano indicando si la media query se cumple
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    const mediaQueryList = window.matchMedia(query)
    const updateMatch = () => setMatches(mediaQueryList.matches)

    updateMatch()
    mediaQueryList.addEventListener("change", updateMatch)

    return () => mediaQueryList.removeEventListener("change", updateMatch)
  }, [query])

  return matches
}
