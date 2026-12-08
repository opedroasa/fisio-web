import { casos } from '../../dados/conteudo'
import { SeloExemplo, Revelar, TituloSecao } from '../Revelar'

export function Casos() {
  return (
    <section id="casos" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-32">
      <TituloSecao rotulo="Casos tratados" titulo="Da queixa ao resultado">
        Alguns exemplos de como avaliação, raciocínio clínico e tratamento se conectam na prática.
      </TituloSecao>

      <div className="grid gap-6 lg:grid-cols-3">
        {casos.map((caso, i) => (
          <Revelar key={caso.paciente} atraso={i * 0.12}>
            <article className="flex h-full flex-col rounded-3xl border border-borda bg-superficie p-6 md:p-8">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-xl font-semibold uppercase">{caso.paciente}</h3>
                <SeloExemplo className="shrink-0" />
              </div>
              <dl className="mt-6 space-y-5 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-widest text-suave">Queixa</dt>
                  <dd className="mt-1">{caso.queixa}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-widest text-suave">Abordagem</dt>
                  <dd className="mt-1">{caso.abordagem}</dd>
                </div>
                <div className="rounded-2xl bg-dourado/10 p-4">
                  <dt className="text-xs uppercase tracking-widest text-dourado">Resultado</dt>
                  <dd className="mt-1 font-medium text-creme">{caso.resultado}</dd>
                </div>
              </dl>
            </article>
          </Revelar>
        ))}
      </div>
    </section>
  )
}
