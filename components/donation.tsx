"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Heart, Users, HandCoins, Apple, ArrowRight, Copy, Check } from "lucide-react"

const PIX_KEY = "24.492.290/0001-04"
// Mesmo conteúdo do QR Code em /qrcode-pix.png. Se trocar um, troque o outro.
const PIX_CODE =
  "00020126640014br.gov.bcb.pix0114244922900001040224Soc de Assist aos Pobres5204000053039865802BR5925SOCIEDADE DE ASSISTENCIA 6015SANTA RITA DO S62090505Asilo6304226A"

const donationOptions = [
  {
    icon: HandCoins,
    title: "Pix",
    description: "Faça uma doação rápida e segura via Pix para nossa chave institucional.",
  },
  {
    icon: Heart,
    title: "Mensal Recorrente",
    description: "Quer contribuir todo mês? Fale com a gente pelo WhatsApp para combinar a sua doação.",
    href: "https://wa.me/553588622202?text=Ol%C3%A1%21%20Gostaria%20de%20fazer%20uma%20doa%C3%A7%C3%A3o%20mensal%20ao%20asilo.",
    linkLabel: "Combinar pelo WhatsApp",
  },
  {
    icon: Apple,
    title: "Doações de Itens",
    description: "Doe alimentos, roupas, materiais de higiene e outros itens essenciais.",
  },
]

export function Donation() {
  const [openQR, setOpenQR] = useState(false)
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle")

  async function copyPixCode() {
    try {
      await navigator.clipboard.writeText(PIX_CODE)
      setCopyStatus("copied")
    } catch {
      setCopyStatus("failed")
    }
  }

  function closeQR() {
    setOpenQR(false)
    setCopyStatus("idle")
  }

  return (
    <section id="doar" className="py-20 lg:py-28 bg-primary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* TEXTO */}
          <div>
            <span className="text-sm font-medium tracking-wider uppercase text-primary-foreground/70">
              Faça a Diferença
            </span>

            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-primary-foreground leading-tight text-balance">
              Sua ajuda transforma vidas
            </h2>

            <p className="mt-6 text-primary-foreground/85 text-lg leading-relaxed">
              Cada contribuição, por menor que seja, faz uma diferença enorme na
              vida dos nossos idosos. Sua generosidade ajuda a manter os
              cuidados, a alimentação, os medicamentos e as atividades que
              trazem alegria e dignidade.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">

              {/* BOTÃO DOAR */}
              <Button
                size="lg"
                onClick={() => setOpenQR(true)}
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-base px-8"
              >
                Doar Agora
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              {/* BOTÃO VOLUNTÁRIO */}
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground text-base px-8"
              >
                <Link href="#contato">
                  <Users className="mr-2 h-4 w-4" />
                  Ser Voluntário
                </Link>
              </Button>
            </div>
          </div>

          {/* OPÇÕES */}
          <div className="flex flex-col gap-4">
            {donationOptions.map((option) => (
              <div
                key={option.title}
                className="bg-primary-foreground/10 border border-primary-foreground/20 rounded-2xl p-6 flex items-start gap-4 hover:bg-primary-foreground/15 transition-colors"
              >
                <div className="flex items-center justify-center w-12 h-12 bg-primary-foreground/20 rounded-xl shrink-0">
                  <option.icon className="h-6 w-6 text-primary-foreground" />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-primary-foreground mb-1">
                    {option.title}
                  </h3>

                  <p className="text-primary-foreground/80 text-sm leading-relaxed">
                    {option.description}
                  </p>
                  {option.href && (
                    <a
                      href={option.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm font-semibold text-primary-foreground underline underline-offset-4"
                    >
                      {option.linkLabel}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MODAL PIX */}
      {openQR && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4"
          onClick={closeQR}
          role="dialog"
          aria-modal="true"
          aria-label="Doe via Pix"
        >
          <div
            className="bg-white p-6 rounded-2xl text-center max-w-sm w-full max-h-full overflow-y-auto animate-in fade-in zoom-in"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold text-gray-800">Doe via Pix</h3>

            <p className="mt-2 text-sm text-gray-600">
              No celular, copie o código e cole no app do seu banco, em Pix Copia e Cola.
            </p>

            <button
              onClick={copyPixCode}
              className="mt-4 w-full inline-flex items-center justify-center gap-2 bg-primary text-white font-medium px-4 py-3 rounded-lg hover:opacity-90 transition"
            >
              {copyStatus === "copied" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span aria-live="polite">
                {copyStatus === "copied" ? "Código copiado!" : "Copiar código Pix"}
              </span>
            </button>

            {copyStatus === "failed" && (
              <p className="mt-3 text-left text-xs text-gray-600">
                Não foi possível copiar. Selecione o código abaixo:
                <span className="mt-1 block select-all break-all rounded bg-gray-100 p-2 font-mono">
                  {PIX_CODE}
                </span>
              </p>
            )}

            <p className="mt-5 text-sm text-gray-600">Ou escaneie o QR Code com o app do banco:</p>
            <Image
              src="/qrcode-pix.png"
              alt="QR Code para doação via Pix"
              width={220}
              height={220}
              className="mx-auto mt-2"
            />

            <div className="mt-4 rounded-lg bg-gray-100 px-4 py-3 text-sm text-gray-700">
              <p>
                Chave Pix (CNPJ): <strong className="select-all whitespace-nowrap">{PIX_KEY}</strong>
              </p>
              <p className="mt-1">Sociedade de Assistência aos Pobres</p>
            </div>

            <button
              onClick={closeQR}
              className="mt-4 px-4 py-2 text-sm font-medium text-gray-700 hover:underline"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </section>
  )
}