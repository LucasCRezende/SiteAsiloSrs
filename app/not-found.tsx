import type { Metadata } from 'next'
import Link from 'next/link'
import { Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Página não encontrada - Sociedade de Assistência aos Pobres',
}

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-secondary px-6 text-center">
      <Heart className="h-12 w-12 text-primary" fill="currentColor" />
      <h1 className="mt-6 text-3xl sm:text-4xl font-bold text-foreground text-balance">
        Página não encontrada
      </h1>
      <p className="mt-4 max-w-md text-lg text-muted-foreground leading-relaxed">
        O endereço pode ter mudado ou sido digitado errado. Volte ao início para conhecer o asilo
        e ver como ajudar.
      </p>
      <Button asChild size="lg" className="mt-8">
        <Link href="/">Voltar ao início</Link>
      </Button>
    </main>
  )
}
