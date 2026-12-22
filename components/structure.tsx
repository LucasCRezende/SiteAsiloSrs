"use client"

import Image from "next/image"
import { useState } from "react"
import { X } from "lucide-react"

const photos = [
  {
    src: "/images/structure-1.jpg",
    alt: "Lugar onde os idosos tem atendimento fisioterapico",
    label: "Fisioterapia",
  },
  {
    src: "/images/structure-2.jpg",
    alt: "Área externa com poutronas ao ar livre",
    label: "Área Externa",
  },
  {
    src: "/images/sala-reformada.jpg",
    alt: "Sala de descanso reformada, com piso novo e poltronas",
    label: "Refeitório e sala de descanso",
  },
  {
    src: "/images/structure-4.jpg",
    alt: "Refeitório amplo e limpo",
    label: "Refeitório",
  },
  {
    src: "/images/structure-5.jpg",
    alt: "Espaço ambulatorial acolhedor e funcional",
    label: "Ambulatório",
  },
    {
    src: "/images/structure-6.jpg",
    alt: "Corredor que da acesso ao Asilo",
    label: "Hall de entrada",
  },
]

const renovation = [
  {
    src: "/images/structure-3.jpg",
    alt: "Sala dos idosos antes da reforma, com as paredes e o piso antigos",
    label: "Antes",
    text: "A sala como era, com o piso e as paredes antigos.",
  },
  {
    src: "/images/reforma-1.jpg",
    alt: "Sala vazia durante a obra, com o revestimento branco sendo colocado nas paredes",
    label: "Paredes",
    text: "Com a sala vazia, as paredes receberam revestimento novo.",
  },
  {
    src: "/images/reforma-2.jpg",
    alt: "Piso novo sendo assentado na sala durante a obra",
    label: "Piso",
    text: "Depois veio o piso novo, colocado em toda a sala.",
  },
  {
    src: "/images/reforma-3.jpg",
    alt: "Sala pronta, com piso e revestimento novos e os idosos sentados nas poltronas",
    label: "Sala pronta",
    text: "Pintura feita, poltronas no lugar e todos de volta.",
  },
]

type Photo = { src: string; alt: string }

export function Structure() {
  const [selectedImage, setSelectedImage] = useState<Photo | null>(null)

  return (
    <section id="estrutura" className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-medium tracking-wider uppercase text-primary">
            Nossa Estrutura
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground leading-tight text-balance">
            Espaços pensados para o conforto e bem-estar
          </h2>
          <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
            Cada ambiente foi planejado com carinho para proporcionar segurança,
            acessibilidade e aconchego aos nossos residentes.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 gap-6">
          {photos.map((photo) => (
            <button
              key={photo.label}
              onClick={() => setSelectedImage(photo)}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              aria-label={`Ampliar imagem: ${photo.label}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors duration-300" />
              <span className="absolute bottom-4 left-4 bg-card/90 backdrop-blur-sm text-foreground text-sm font-medium px-4 py-2 rounded-lg">
                {photo.label}
              </span>
            </button>
          ))}
        </div>

        <div
          id="reforma"
          className="mt-14 rounded-3xl bg-secondary p-6 sm:p-10 scroll-mt-24 lg:scroll-mt-28"
        >
          <div className="max-w-2xl">
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground leading-tight text-balance">
              A sala dos nossos idosos foi reformada
            </h3>
            <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
              É nesta sala que eles descansam e convivem. Ela ganhou piso novo, revestimento
              nas paredes e pintura, e ficou mais clara e confortável. Veja como foi a obra.
            </p>
          </div>

          <ol className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6">
            {renovation.map((photo) => (
              <li key={photo.label}>
                <button
                  onClick={() => setSelectedImage(photo)}
                  className="group relative block w-full overflow-hidden rounded-2xl aspect-[3/4] cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  aria-label={`Ampliar imagem da reforma: ${photo.label}`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </button>
                <h4 className="mt-4 text-lg font-bold text-foreground">{photo.label}</h4>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{photo.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 bg-foreground/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-label="Imagem ampliada"
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 p-2 bg-card rounded-full text-foreground hover:bg-card/80 transition-colors"
            aria-label="Fechar imagem"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="relative max-w-5xl w-full h-[80vh]" onClick={(e) => e.stopPropagation()}>
            <Image
              src={selectedImage.src}
              alt={selectedImage.alt}
              fill
              className="object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </section>
  )
}
