"use client"

import Image from "next/image"
import { useState } from "react"
import { Gift, Heart, X } from "lucide-react"

const photos = [
  { src: "/images/natal/natal-1.jpg", alt: "Papai Noel entrega um presente a um morador de chapéu e camisa azul" },
  { src: "/images/natal/natal-2.jpg", alt: "Moradora sorri ao mostrar a camiseta que ganhou de Natal" },
  { src: "/images/natal/natal-3.jpg", alt: "Morador sorri ao receber um par de sapatos novos" },
  { src: "/images/natal/natal-4.jpg", alt: "Moradora abraçada ao Papai Noel, segurando a sacola do presente" },
  { src: "/images/natal/natal-5.jpg", alt: "Morador sorridente segurando a sacola do presente" },
  { src: "/images/natal/natal-6.jpg", alt: "Moradora sorri com a camisola nova no colo" },
  { src: "/images/natal/natal-7.jpg", alt: "Morador recebe o presente das mãos de uma visitante" },
  { src: "/images/natal/natal-8.jpg", alt: "Moradora mostra as pulseiras coloridas no braço" },
]

const videos = [
  { src: "/videos/natal-porta.mp4", poster: "/images/natal/natal-porta-capa.jpg", label: "Papai Noel bate à porta" },
  { src: "/videos/natal-abraco.mp4", poster: "/images/natal/natal-abraco-capa.jpg", label: "Presente e abraço no refeitório" },
  { src: "/videos/natal-varanda.mp4", poster: "/images/natal/natal-varanda-capa.jpg", label: "Abraço na varanda" },
]

export function Natal() {
  const [selected, setSelected] = useState<(typeof photos)[number] | null>(null)

  return (
    <section id="natal" className="py-20 lg:py-28 bg-secondary scroll-mt-16 lg:scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 text-sm font-medium tracking-wider uppercase text-primary">
            <Gift className="h-4 w-4" />
            Natal 2026
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground leading-tight text-balance">
            Todos os nossos idosos foram apadrinhados!
          </h2>
          <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
            Deixamos na portaria as cartinhas dos nossos idosos e, para cada uma, apareceu alguém
            de coração aberto. Ninguém ficou sem padrinho ou madrinha. Quando o Papai Noel chegou,
            vieram os presentes, os abraços e os sorrisos que você vê aqui.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {photos.map((photo) => (
            <button
              key={photo.src}
              onClick={() => setSelected(photo)}
              className="group relative overflow-hidden rounded-2xl aspect-[3/4] cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              aria-label={`Ampliar foto: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </button>
          ))}
        </div>

        <h3 className="mt-14 text-center text-2xl font-bold text-foreground">Veja a entrega em vídeo</h3>
        <div className="mt-6 mx-auto max-w-4xl grid sm:grid-cols-3 gap-6">
          {videos.map((video) => (
            <figure key={video.src} className="mx-auto w-full max-w-xs">
              <video
                src={video.src}
                poster={video.poster}
                controls
                muted
                playsInline
                preload="none"
                aria-label={video.label}
                className="w-full aspect-[9/16] rounded-2xl bg-foreground object-cover"
              />
              <figcaption className="mt-3 text-center text-sm text-muted-foreground">{video.label}</figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-14 lg:mt-20 rounded-3xl bg-primary px-6 py-12 sm:px-12 sm:py-16 text-center text-primary-foreground shadow-lg">
          <Heart className="mx-auto h-8 w-8" fill="currentColor" />
          <h3 className="mt-5 text-3xl sm:text-4xl font-bold leading-tight text-balance">
            Feliz Natal e um feliz Ano Novo!
          </h3>
          <div className="mt-6 mx-auto max-w-2xl space-y-4 text-lg leading-relaxed">
            <p>
              Quem escolheu uma cartinha fez um idoso se sentir lembrado. A cada padrinho, madrinha,
              doador, voluntário e profissional da nossa equipe, o nosso muito obrigado.
            </p>
            <p>
              Que o Natal da sua família tenha a mesma alegria que vimos por aqui, e que 2027 chegue
              com saúde, paz e boas companhias.
            </p>
          </div>
          <p className="mt-8 font-serif text-xl font-bold">Sociedade de Assistência aos Pobres</p>
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-foreground/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-label="Foto ampliada"
        >
          <button
            onClick={() => setSelected(null)}
            className="absolute top-4 right-4 z-10 p-2 bg-card rounded-full text-foreground hover:bg-card/80 transition-colors"
            aria-label="Fechar foto"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="relative max-w-5xl w-full h-[80vh]" onClick={(e) => e.stopPropagation()}>
            <Image src={selected.src} alt={selected.alt} fill className="object-contain" />
          </div>
        </div>
      )}
    </section>
  )
}
