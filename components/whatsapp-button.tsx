"use client"

import { useEffect, useState } from "react"
import { MessageCircle } from "lucide-react"

export function WhatsAppButton() {
  // No celular, o botão só aparece depois que a pessoa rola a capa, para não cobrir o texto.
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.5)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <a
      href="https://wa.me/553588622202?text=Ol%C3%A1%21%20Gostaria%20de%20saber%20mais%20sobre%20a%20Sociedade%20de%20Assist%C3%AAncia%20aos%20Pobres."
      target="_blank"
      rel="noopener noreferrer"
      className={`${scrolled ? "flex" : "hidden sm:flex"} fixed bottom-6 right-6 z-50 items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:bg-[#20BD5A] hover:scale-110 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4`}
      aria-label="Fale conosco pelo WhatsApp"
    >
      <MessageCircle className="h-7 w-7" fill="currentColor" />
    </a>
  )
}
