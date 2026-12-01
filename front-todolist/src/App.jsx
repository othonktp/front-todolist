import './App.css'
import Sidebar from './componentes/Sidebar'
import Tarefas from './componentes/Tarefas'
import {CheckCircle} from '@mui/icons-material'
function App() {
  
  return (
    <div className="tela-inteira">
      <header>
        <h1>tarefas app</h1>
        <CheckCircle></CheckCircle>
      </header>
      <div className='conteiner-do-conteudo'>
         <Sidebar></Sidebar>
         <section className='conteudo-principal'>
              <Tarefas></Tarefas>
         </section>
      </div>
    </div>
  )
}

export default App
