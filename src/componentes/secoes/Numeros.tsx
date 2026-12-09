import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { numeros, type Numero } from '../../dados/conteudo'
import { Revelar } from '../Revelar'

function Contador({ numero }: { numero: Numero }) {
  const ref = useRef<HTMLSpanElement>(null)
  const visivel = useInView(ref, { once: true })
  const reduzirMovimento = useReducedMotion()
  const [valor, setValor] = useState(0)

  useEffect(() => {
    if (!visivel) return
    if (reduzirMovimento) {
      setValor(numero.valor)
      return
    }
    const animacao = animate(0, numero.valor, {
      duration: 1.8,
      ease: 'easeOut',
      onUpdate: (atual) => setValor(Math.round(atual)),
    })
    return () => animacao.stop()
  }, [visivel, reduzirMovimento, numero.valor])

  return (
    <span ref={ref}>
      {valor}
      {numero.sufixo}
    </span>
  )
}

export function Numeros() {
  return (
    <section className="border-y border-borda bg-superficie">
      <div className="mx-auto grid max-w-6xl grid-cols-3 gap-px bg-borda">
        {numeros.map((numero, i) => (
          <Revelar key={numero.rotulo} atraso={i * 0.1} className="bg-superficie px-2 py-8 text-center sm:px-5 md:py-12">
            <p className="font-display text-4xl font-semibold text-dourado md:text-6xl">
              <Contador numero={numero} />
            </p>
            <p className="mx-auto mt-2 max-w-[14rem] text-xs leading-snug text-creme/90 sm:text-sm">{numero.rotulo}</p>
            {numero.detalhe && <p className="mt-1 text-[11px] leading-snug text-suave sm:text-xs">({numero.detalhe})</p>}
          </Revelar>
        ))}
      </div>
    </section>
  )
}
