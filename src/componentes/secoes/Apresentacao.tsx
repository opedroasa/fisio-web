import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { imagemDestaque } from '../../dados/conteudo'

export function Apresentacao() {
  const reduzirMovimento = useReducedMotion()
  const { scrollY } = useScroll()
  const imagemY = useTransform(scrollY, [0, 600], [0, reduzirMovimento ? 0 : 120])
  const opacidadeImagem = useTransform(scrollY, [0, 500], [1, 0.3])

  const surgir = (atraso: number) => ({
    initial: { opacity: 0, y: reduzirMovimento ? 0 : 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay: atraso, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section id="topo" className="relative overflow-hidden pt-20 md:pt-16">
      <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-dourado/10 blur-[120px]" />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-8 md:grid-cols-2 md:gap-12 md:px-8 md:pb-24 md:pt-16">
        <div>
          <motion.p {...surgir(0.1)} className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-dourado">
            Fisioterapeuta · Professor · Palestrante
          </motion.p>
          <motion.h1
            {...surgir(0.2)}
            className="font-display text-[clamp(3rem,12vw,6.5rem)] font-semibold uppercase leading-[0.9]"
          >
            Hugo
            <br />
            <span className="text-dourado">Eduardo</span>
          </motion.h1>
          <motion.p {...surgir(0.35)} className="mt-6 max-w-md text-base text-suave md:text-lg">
            Especialista em pé, tornozelo e joelho. Ensino terapia manual com o pé no chão da prática clínica,
            em cursos, palestras e workshops.
          </motion.p>
          <motion.div {...surgir(0.5)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#cursos"
              className="rounded-full bg-dourado px-7 py-3.5 text-center font-semibold text-fundo transition hover:bg-dourado-claro"
            >
              Ver cursos
            </a>
            <a
              href="#palestras"
              className="rounded-full border border-creme/20 px-7 py-3.5 text-center font-semibold transition hover:border-dourado hover:text-dourado"
            >
              Convidar para palestra
            </a>
          </motion.div>
        </div>

        <motion.div
          className="relative mx-3 md:mx-0"
          initial={{ opacity: 0, scale: reduzirMovimento ? 1 : 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div style={{ y: imagemY, opacity: opacidadeImagem }} className="relative">
            <div className="absolute -inset-3 rounded-[2rem] border border-dourado/30" />
            <img
              src={imagemDestaque}
              alt="Hugo Eduardo palestrando com microfone"
              className="relative aspect-[4/5] w-full rounded-[1.75rem] object-cover object-[50%_20%] md:aspect-square"
            />
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-borda bg-fundo/70 p-4 backdrop-blur-md">
              <p className="text-xs uppercase tracking-widest text-dourado">Formação</p>
              <p className="text-sm text-creme">Fisioterapia · Unitri &nbsp;|&nbsp; Pós-graduação · IBRAESP</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <a href="#sobre" aria-label="Rolar para baixo" className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 text-suave md:block">
        <ArrowDown className="animate-bounce" size={20} />
      </a>
    </section>
  )
}
