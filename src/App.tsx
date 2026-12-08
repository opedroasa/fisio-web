import { Cabecalho } from './componentes/secoes/Cabecalho'
import { Apresentacao } from './componentes/secoes/Apresentacao'
import { Numeros } from './componentes/secoes/Numeros'
import { Especialidades } from './componentes/secoes/Especialidades'
import { Trajetoria } from './componentes/secoes/Trajetoria'
import { Cursos } from './componentes/secoes/Cursos'
import { Palestras } from './componentes/secoes/Palestras'
import { Casos } from './componentes/secoes/Casos'
import { Clinica } from './componentes/secoes/Clinica'
import { Rodape } from './componentes/secoes/Rodape'

export default function App() {
  return (
    <>
      <Cabecalho />
      <main>
        <Apresentacao />
        <Numeros />
        <Especialidades />
        <Trajetoria />
        <Cursos />
        <Palestras />
        <Casos />
        <Clinica />
      </main>
      <Rodape />
    </>
  )
}
