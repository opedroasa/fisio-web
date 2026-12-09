import { Check, Clock, Sparkles, Users } from 'lucide-react'
import { cursos, linkWhatsapp, mentoria } from '../../dados/conteudo'
import { Revelar, TituloSecao } from '../Revelar'

export function Cursos() {
  return (
    <section id="mentoria" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-32">
      <TituloSecao rotulo="Mentoria & Cursos" titulo="Aprenda na prática">
        Mentoria e cursos presenciais para fisioterapeutas e estudantes: muita prática e raciocínio clínico baseado
        em evidência.
      </TituloSecao>

      <Revelar className="mb-6">
        <div className="relative overflow-hidden rounded-3xl border border-dourado/40 bg-gradient-to-br from-dourado/15 via-superficie to-superficie p-6 md:flex md:items-center md:justify-between md:gap-10 md:p-10">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-dourado">
              <Sparkles size={14} /> Destaque
            </p>
            <h3 className="mt-3 font-display text-3xl font-semibold uppercase md:text-4xl">{mentoria.titulo}</h3>
            <p className="mt-3 leading-relaxed text-creme/85">{mentoria.texto}</p>
          </div>
          <a
            href={linkWhatsapp('Olá Hugo! Quero saber sobre a mentoria.')}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-block w-full shrink-0 rounded-full bg-dourado px-7 py-3.5 text-center font-semibold text-fundo transition hover:bg-dourado-claro md:mt-0 md:w-auto"
          >
            Quero saber sobre a mentoria
          </a>
        </div>
      </Revelar>

      <div className="grid gap-6 md:grid-cols-2">
        {cursos.map((curso, i) => (
          <Revelar key={curso.titulo} atraso={(i % 2) * 0.12}>
            <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-borda bg-superficie transition hover:border-dourado/50">
              <div className="overflow-hidden">
                <img
                  src={curso.imagem}
                  alt={`Divulgação do curso ${curso.titulo}`}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-top transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <h3 className="font-display text-2xl font-semibold uppercase md:text-3xl">{curso.titulo}</h3>
                <p className="mt-2 text-suave">{curso.chamada}</p>

                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-creme/80">
                  <span className="flex items-center gap-1.5">
                    <Clock size={16} className="text-dourado" /> {curso.formato}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users size={16} className="text-dourado" /> {curso.publico}
                  </span>
                </div>

                <ul className="mt-5 space-y-2 text-sm">
                  {curso.destaques.map((destaque) => (
                    <li key={destaque} className="flex items-center gap-2">
                      <Check size={16} className="shrink-0 text-dourado" /> {destaque}
                    </li>
                  ))}
                </ul>

                <a
                  href={linkWhatsapp(`Olá Hugo! Quero entrar na lista de espera do curso ${curso.titulo}.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto inline-block rounded-full bg-dourado px-6 py-3 text-center font-semibold text-fundo transition hover:bg-dourado-claro md:self-start"
                  style={{ marginTop: '1.75rem' }}
                >
                  Entrar na lista de espera
                </a>
              </div>
            </article>
          </Revelar>
        ))}
      </div>
    </section>
  )
}
