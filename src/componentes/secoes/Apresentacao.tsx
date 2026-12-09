import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { credenciais, imagemDestaque } from '../../dados/conteudo'

export function Apresentacao() {
  const reduzirMovimento = useReducedMotion()
  const { scrollY } = useScroll()
  // No celular a foto fica abaixo do texto: o parallax/esmaecer a escureceria justo quando ela aparece.
  const efeitoRolagem = !reduzirMovimento && window.matchMedia('(min-width: 768px)').matches
  const imagemY = useTransform(scrollY, [0, 600], [0, efeitoRolagem ? 120 : 0])
  const opacidadeImagem = useTransform(scrollY, [0, 500], [1, efeitoRolagem ? 0.3 : 1])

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
            Aqui você encontra tudo que precisa para que eu possa te ajudar!
          </motion.p>
          <motion.div {...surgir(0.5)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#atendimento"
              className="rounded-full bg-dourado px-7 py-3.5 text-center font-semibold text-fundo transition hover:bg-dourado-claro"
            >
              Agendar uma consulta
            </a>
            <a
              href="#mentoria"
              className="rounded-full border border-creme/20 px-7 py-3.5 text-center font-semibold transition hover:border-dourado hover:text-dourado"
            >
              Quero saber sobre a mentoria
            </a>
            <a
              href="#palestras"
              className="rounded-full border border-creme/20 px-7 py-3.5 text-center font-semibold transition hover:border-dourado hover:text-dourado"
            >
              Contratar para palestra/consultoria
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
            {/* No celular o card fica abaixo da foto, para não cobrir o Hugo; no desktop ele sobrepõe a base da imagem */}
            <ul className="relative mt-6 space-y-1.5 rounded-2xl border border-borda bg-superficie p-4 text-sm text-creme md:absolute md:bottom-4 md:left-4 md:right-4 md:mt-0 md:bg-fundo/75 md:backdrop-blur-md">
              {credenciais.map((credencial) => (
                <li key={credencial} className="flex gap-2">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-dourado" />
                  {credencial}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>

      <a href="#sobre" aria-label="Rolar para baixo" className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 text-suave md:block">
        <ArrowDown className="animate-bounce" size={20} />
      </a>
    </section>
  )
}
