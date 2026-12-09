import { ArrowUpRight, Instagram, MapPin } from 'lucide-react'
import { clinicas, linkWhatsapp } from '../../dados/conteudo'
import { Revelar, TituloSecao } from '../Revelar'

export function Clinica() {
  return (
    <section id="atendimento" className="bg-superficie py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <TituloSecao rotulo="Atendimento" titulo="Onde me encontrar">
          Atendo em Uberlândia-MG, no Evidence Instituto Clínico.
        </TituloSecao>

        <div className="grid gap-6 md:grid-cols-2">
          {clinicas.map((clinica, i) => (
            <Revelar key={clinica.nome} atraso={i * 0.12}>
              <a
                href={clinica.instagram}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col rounded-3xl border border-borda bg-fundo p-6 transition hover:border-dourado/50 md:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl font-semibold uppercase">{clinica.nome}</h3>
                  <ArrowUpRight className="shrink-0 text-dourado transition group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
                <p className="mt-3 text-suave">{clinica.texto}</p>
                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  <span className="flex items-center gap-1.5 text-creme/80">
                    <MapPin size={16} className="text-dourado" /> Uberlândia-MG
                  </span>
                  <span className="flex items-center gap-1.5 text-creme/80">
                    <Instagram size={16} className="text-dourado" /> {clinica.perfil}
                  </span>
                </div>
              </a>
            </Revelar>
          ))}
        </div>

        <Revelar atraso={0.2}>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl border border-dashed border-borda p-6 sm:flex-row sm:items-center md:p-8">
            <div>
              <p className="font-display text-xl uppercase">É paciente?</p>
              <p className="text-sm text-suave">Fale direto comigo para tirar dúvidas ou agendar uma avaliação.</p>
            </div>
            <a
              href={linkWhatsapp('Olá Hugo! Sou paciente e gostaria de agendar uma avaliação.')}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-creme/20 px-6 py-3 text-sm font-semibold transition hover:border-dourado hover:text-dourado"
            >
              Agendar avaliação
            </a>
          </div>
        </Revelar>
      </div>
    </section>
  )
}
