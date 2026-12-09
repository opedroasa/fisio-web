import { motion } from 'framer-motion'
import { Briefcase, Mic, Podcast } from 'lucide-react'
import { consultoria, imagemPodcast, imagemPalestra, temasPalestras, linkWhatsapp } from '../../dados/conteudo'
import { Revelar, TituloSecao } from '../Revelar'

export function Palestras() {
  return (
    <section id="palestras" className="relative overflow-hidden bg-superficie py-20 md:py-32">
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-dourado/10 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <TituloSecao rotulo="Palestras · Consultorias · Treinamentos" titulo="Leve o Hugo para o seu evento ou empresa">
          Universidades, pós-graduações, congressos, empresas e podcasts. Conteúdo técnico com uma comunicação que
          prende a plateia.
        </TituloSecao>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <ul className="divide-y divide-borda border-y border-borda">
              {temasPalestras.map((tema, i) => (
                <motion.li
                  key={tema}
                  className="flex items-center gap-4 py-4"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.6, delay: i * 0.06 }}
                >
                  <span className="font-display text-sm text-dourado">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-lg">{tema}</span>
                </motion.li>
              ))}
            </ul>

            <Revelar atraso={0.2}>
              <a
                href={linkWhatsapp('Olá Hugo! Gostaria de contratar você para uma palestra/consultoria.')}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-dourado px-7 py-3.5 font-semibold text-fundo transition hover:bg-dourado-claro sm:w-auto"
              >
                <Mic size={18} /> Contratar para palestra/consultoria
              </a>
            </Revelar>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Revelar className="col-span-2" escala={0.95}>
              <img
                src={imagemPalestra}
                alt="Cartaz da palestra Terapia Manual Aplicada à Coluna"
                loading="lazy"
                className="aspect-[16/10] w-full rounded-3xl border border-borda object-cover object-top"
              />
            </Revelar>
            <Revelar className="col-span-2" atraso={0.15} escala={0.95}>
              <div className="flex items-center gap-4 rounded-3xl border border-borda bg-fundo p-4">
                <img
                  src={imagemPodcast}
                  alt="Hugo no podcast Ritmo Certo"
                  loading="lazy"
                  className="h-24 w-24 shrink-0 rounded-2xl object-cover object-top sm:h-28 sm:w-28"
                />
                <div>
                  <p className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-dourado">
                    <Podcast size={14} /> Na mídia
                  </p>
                  <p className="mt-1 font-display text-xl uppercase">Podcast Ritmo Certo</p>
                  <p className="text-sm text-suave">Corrida, lesões e fisioterapia na performance.</p>
                </div>
              </div>
            </Revelar>
            <Revelar className="col-span-2" atraso={0.25} escala={0.95}>
              <div className="flex items-center gap-4 rounded-3xl border border-borda bg-fundo p-4">
                <img
                  src={consultoria.imagem}
                  alt="Hugo em treinamento para equipe de loja de tênis"
                  loading="lazy"
                  className="h-24 w-24 shrink-0 rounded-2xl object-cover object-top sm:h-28 sm:w-28"
                />
                <div>
                  <p className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-dourado">
                    <Briefcase size={14} /> Consultoria
                  </p>
                  <p className="mt-1 font-display text-xl uppercase">{consultoria.titulo}</p>
                  <p className="text-sm text-suave">{consultoria.texto}</p>
                </div>
              </div>
            </Revelar>
          </div>
        </div>
      </div>
    </section>
  )
}
