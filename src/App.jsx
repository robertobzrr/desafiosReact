import MensagemAoAbrir from './components/MensagemAoAbrir'
import ListaProdutos from './components/ListaProdutos'
import CadastrarTarefa from './components/CadastrarTarefa'
import ListaRecados from './components/ListaRecados'
import './App.css'

function App() {
  return (
    <div>
      <MensagemAoAbrir />

      <hr />
      <ListaProdutos />

      <hr />
      <CadastrarTarefa />

      <hr />
      <ListaRecados />
    </div>
  )
}

export default App
