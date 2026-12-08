import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

type RevelarProps = {
  children: ReactNode
  atraso?: number
  y?: number
  x?: number
  escala?: number
  className?: string
}

/** Faz o conteúdo surgir quando entra na tela. Com "reduzir movimento" ativo no sistema, só aparece com fade. */
export function Revelar({ children, atraso = 0, y = 40, x = 0, escala = 1, className }: RevelarProps) {
  const reduzirMovimento = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduzirMovimento ? { opacity: 0 } : { opacity: 0, y, x, scale: escala }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduzirMovimento ? 0.2 : 0.8, delay: atraso, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/** Marca conteúdo inventado do protótipo, para não ser confundido com dado real. */
export function SeloExemplo({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-block rounded-full border border-dourado/40 bg-dourado/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-dourado ${className}`}
    >
      Exemplo
    </span>
  )
}

export function TituloSecao({ rotulo, titulo, children }: { rotulo: string; titulo: string; children?: ReactNode }) {
  return (
    <Revelar className="mb-10 md:mb-14">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-dourado">{rotulo}</p>
      <h2 className="font-display text-4xl font-semibold uppercase leading-none text-creme md:text-6xl">{titulo}</h2>
      {children && <p className="mt-4 max-w-2xl text-suave md:text-lg">{children}</p>}
    </Revelar>
  )
}
