import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { trajetoria } from '../../dados/conteudo'
import { TituloSecao } from '../Revelar'

export function Trajetoria() {
  const ref = useRef<HTMLDivElement>(null)
  const reduzirMovimento = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const escalaLinha = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="trajetoria" className="relative overflow-hidden bg-superficie py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <TituloSecao rotulo="Trajetória" titulo="Menos de 10 anos entre a primeira e a última foto">
          No início, falar em público era um desafio. Hoje, comunicar é uma das minhas maiores forças. Ninguém precisa
          começar pronto.
        </TituloSecao>

        <div ref={ref} className="relative">
          {/* linha base + linha dourada que cresce com o scroll */}
          <div className="absolute bottom-0 left-4 top-0 w-px bg-borda md:left-1/2" />
          <motion.div
            style={{ scaleY: reduzirMovimento ? 1 : escalaLinha }}
            className="absolute bottom-0 left-4 top-0 w-px origin-top bg-dourado md:left-1/2"
          />

          <ol className="space-y-14 md:space-y-24">
            {trajetoria.map((item, i) => {
              const esquerda = i % 2 === 0
              return (
                <li key={item.titulo} className="relative grid gap-5 pl-12 md:grid-cols-2 md:gap-16 md:pl-0">
                  <span className="absolute left-4 top-2 h-3 w-3 -translate-x-1/2 rounded-full bg-dourado ring-4 ring-superficie md:left-1/2" />

                  <motion.figure
                    className={`overflow-hidden rounded-3xl border border-borda ${esquerda ? 'md:order-1' : 'md:order-2'}`}
                    initial={reduzirMovimento ? { opacity: 0 } : { opacity: 0, x: esquerda ? -60 : 60, scale: 0.94 }}
                    whileInView={{ opacity: 1, x: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <motion.img
                      src={item.imagem}
                      alt={item.titulo}
                      loading="lazy"
                      className="aspect-[5/4] w-full object-cover object-top"
                      initial={reduzirMovimento ? undefined : { scale: 1.15 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </motion.figure>

                  <motion.div
                    className={`flex flex-col justify-center ${esquerda ? 'md:order-2' : 'md:order-1 md:text-right'}`}
                    initial={reduzirMovimento ? { opacity: 0 } : { opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, delay: 0.15 }}
                  >
                    <p className="font-display text-6xl font-semibold leading-none text-dourado/90 md:text-8xl">{item.ano}</p>
                    <h3 className="mt-3 font-display text-2xl font-semibold uppercase md:text-3xl">{item.titulo}</h3>
                    <p className="mt-2 text-suave">{item.texto}</p>
                  </motion.div>
                </li>
              )
            })}
          </ol>
        </div>

        <motion.blockquote
          className="mx-auto mt-20 max-w-3xl text-center font-display text-2xl uppercase leading-tight md:text-4xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          "O que hoje é uma dificuldade pode se tornar uma das suas{' '}
          <span className="text-dourado">maiores habilidades</span> amanhã."
        </motion.blockquote>
      </div>
    </section>
  )
}
