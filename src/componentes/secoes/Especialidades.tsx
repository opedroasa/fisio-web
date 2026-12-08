import { Activity, Bone, Footprints, Hand } from 'lucide-react'
import { especialidades, type Especialidade } from '../../dados/conteudo'
import { Revelar, TituloSecao } from '../Revelar'

const icones: Record<Especialidade['icone'], typeof Activity> = {
  footprints: Footprints,
  bone: Bone,
  hand: Hand,
  activity: Activity,
}

export function Especialidades() {
  return (
    <section id="sobre" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-32">
      <TituloSecao rotulo="Especialidades" titulo="Onde eu faço a diferença">
        Fisioterapeuta e sócio do Evidence Instituto Clínico, com foco em membros inferiores, terapia manual e
        biomecânica. Tudo baseado em evidência e testado na prática.
      </TituloSecao>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {especialidades.map((especialidade, i) => {
          const Icone = icones[especialidade.icone]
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
