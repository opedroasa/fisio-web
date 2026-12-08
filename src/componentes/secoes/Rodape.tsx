import { motion } from 'framer-motion'
import { Instagram, MessageCircle } from 'lucide-react'
import { INSTAGRAM, formacao, linkWhatsapp } from '../../dados/conteudo'

export function Rodape() {
  return (
    <>
      <footer className="border-t border-borda">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-end md:justify-between md:px-8">
          <div>
            <p className="font-display text-3xl font-semibold uppercase">
              Hugo <span className="text-dourado">Eduardo</span>
            </p>
            <p className="mt-1 text-sm text-suave">Hugo Eduardo da Silva Alexandre · Fisioterapeuta</p>
            <ul className="mt-4 space-y-1 text-sm text-suave">
              {formacao.map((item) => (
                <li key={item.titulo}>
                  {item.titulo} · <span className="text-creme">{item.instituicao}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex gap-3">
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="grid h-12 w-12 place-items-center rounded-full border border-borda transition hover:border-dourado hover:text-dourado"
            >
              <Instagram size={20} />
            </a>
            <a
              href={linkWhatsapp('Olá Hugo! Vim pelo seu site.')}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="grid h-12 w-12 place-items-center rounded-full border border-borda transition hover:border-dourado hover:text-dourado"
            >
              <MessageCircle size={20} />
            </a>
          </div>
        </div>
        <p className="border-t border-borda px-5 py-5 text-center text-xs text-suave">
          © {new Date().getFullYear()} Hugo Eduardo. Protótipo: conteúdos marcados como "Exemplo" são ilustrativos.
        </p>
      </footer>

      <motion.a
        href={linkWhatsapp('Olá Hugo! Vim pelo seu site.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-dourado text-fundo shadow-lg shadow-dourado/20"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.2, type: 'spring' }}
        whileHover={{ scale: 1.08 }}
      >
        <MessageCircle size={26} />
      </motion.a>
    </>
  )
}
