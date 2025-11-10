'use client'
import { redirect } from "next/navigation";
import { useEffect, useState } from "react"
export default function Home() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setScrolled(true)
        document.body.classList.add("scrolled")
      } else {
        setScrolled(false)
        document.body.classList.remove("scrolled")
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])
     redirect('/inicio')
}
