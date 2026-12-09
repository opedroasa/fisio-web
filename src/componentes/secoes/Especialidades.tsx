import { Activity, Bone, Footprints, GraduationCap, Hand, Mic, Stethoscope, Target } from 'lucide-react'
import { especialidades, sobre, type BlocoSobre, type Especialidade } from '../../dados/conteudo'
import { Revelar, TituloSecao } from '../Revelar'

const iconesSobre: Record<BlocoSobre['icone'], typeof Activity> = {
  stethoscope: Stethoscope,
  footprints: Footprints,
  graduation: GraduationCap,
  mic: Mic,
  target: Target,
}

const iconesEspecialidade: Record<Especialidade['icone'], typeof Activity> = {
  footprints: Footprints,
  bone: Bone,
  hand: Hand,
  activity: Activity,
}

export function Especialidades() {
  return (
    <section id="sobre" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-32">
      <TituloSecao rotulo="Sobre" titulo="Onde eu faço a diferença" />

      {/* Bio do Hugo: o primeiro bloco ocupa a linha inteira e os outros quatro formam uma grade 2x2 */}
      <div className="grid gap-4 md:grid-cols-2">
        {sobre.map((bloco, i) => {
          const Icone = iconesSobre[bloco.icone]
          const principal = i === 0
          return (
            <Revelar key={bloco.titulo} atraso={principal ? 0 : (i % 2) * 0.1} className={principal ? 'md:col-span-2' : ''}>
              <article
                className={`h-full rounded-3xl border p-6 md:p-8 ${
                  principal ? 'border-dourado/40 bg-dourado/[0.07]' : 'border-borda bg-superficie'
                }`}
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-dourado/10 text-dourado">
                    <Icone size={20} />
                  </div>
                  <h3 className="font-display text-lg font-semibold uppercase leading-tight md:text-xl">{bloco.titulo}</h3>
                </div>
                <p className={`leading-relaxed text-creme/85 ${principal ? 'md:text-lg' : 'text-[15px]'}`}>{bloco.texto}</p>
              </article>
            </Revelar>
          )
        })}
      </div>

      <Revelar className="mb-6 mt-16 md:mt-20">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-dourado">Especialidades</p>
      </Revelar>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {especialidades.map((especialidade, i) => {
          const Icone = iconesEspecialidade[especialidade.icone]
          return (
            <Revelar key={especialidade.titulo} atraso={i * 0.1}>
              <article className="group h-full rounded-3xl border border-borda bg-superficie p-6 transition hover:-translate-y-1 hover:border-dourado/50">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-dourado/10 text-dourado transition group-hover:bg-dourado group-hover:text-fundo">
                  <Icone size={22} />
                </div>
                <h3 className="font-display text-xl font-semibold uppercase">{especialidade.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-suave">{especialidade.texto}</p>
              </article>
            </Revelar>
          )
        })}
      </div>
    </section>
  )
}
