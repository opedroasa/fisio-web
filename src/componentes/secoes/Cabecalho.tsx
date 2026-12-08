import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { linksNavegacao, linkWhatsapp } from '../../dados/conteudo'

export function Cabecalho() {
  const [menuAberto, setMenuAberto] = useState(false)
  const [rolou, setRolou] = useState(false)

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 24)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuAberto ? 'hidden' : ''
  }, [menuAberto])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        rolou || menuAberto ? 'border-b border-borda bg-fundo/80 backdrop-blur-lg' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#topo" className="font-display text-xl font-semibold uppercase tracking-wide" onClick={() => setMenuAberto(false)}>
          Hugo <span className="text-dourado">Eduardo</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {linksNavegacao.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-suave transition-colors hover:text-dourado">
              {link.rotulo}
            </a>
          ))}
          <a
            href={linkWhatsapp('Olá Hugo! Vim pelo seu site.')}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-dourado px-5 py-2 text-sm font-semibold text-fundo transition hover:bg-dourado-claro"
          >
            Fale comigo
          </a>
        </nav>

        <button
          className="grid h-10 w-10 place-items-center rounded-full border border-borda md:hidden"
          onClick={() => setMenuAberto((aberto) => !aberto)}
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuAberto}
        >
          {menuAberto ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {menuAberto && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100dvh' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden bg-fundo md:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 pt-6">
              {linksNavegacao.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setMenuAberto(false)}
                    className="block border-b border-borda py-4 font-display text-3xl uppercase text-creme"
                  >
                    {link.rotulo}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
