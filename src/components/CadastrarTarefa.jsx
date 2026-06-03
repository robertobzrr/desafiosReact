import { useState } from 'react'
import axios from 'axios'

const CadastrarTarefa = () => {
  const [titulo, setTitulo] = useState('')
  const [descricao, setDescricao] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    axios.post('http://localhost:3001/tarefas', { titulo, descricao })
      .then(() => {
        alert('Tarefa cadastrada!')
        setTitulo('')
        setDescricao('')
      })
      .catch(() => {
        alert('Deu ruim :(')
      })
  }

  return (
    <div>
      <h2>Cadastrar Tarefa</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Título: </label>
          <input
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
          />
        </div>

        <div>
          <label>Descrição: </label>
          <input
            type="text"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
          />
        </div>

        <button type="submit">Cadastrar</button>
      </form>
    </div>
  )
}

export default CadastrarTarefa
