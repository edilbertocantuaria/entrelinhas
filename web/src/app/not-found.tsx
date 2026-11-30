'use client'

import Link from 'next/link'
import { EmptyState } from '@/components/common'
import { buttonVariants } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="flex min-h-full flex-col justify-center">
      <EmptyState
        esther="perdida"
        title="Esta página não existe"
        description="Procurei por todo canto: o caminho mudou ou o endereço está incompleto."
        action={
          <Link href="/" className={buttonVariants()}>
            Voltar para Hoje
          </Link>
        }
      />
    </div>
  )
}
