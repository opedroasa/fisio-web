import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { numeros, type Numero } from '../../dados/conteudo'
import { SeloExemplo, Revelar } from '../Revelar'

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
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-borda md:grid-cols-4">
        {numeros.map((numero, i) => (
          <Revelar key={numero.rotulo} atraso={i * 0.1} className="bg-superficie px-5 py-8 text-center md:py-12">
            <p className="font-display text-4xl font-semibold text-dourado md:text-6xl">
              <Contador numero={numero} />
            </p>
            <p className="mt-2 text-sm text-suave">{numero.rotulo}</p>
            {numero.exemplo && <SeloExemplo className="mt-2" />}
          </Revelar>
        ))}
      </div>
    </section>
  )
}
