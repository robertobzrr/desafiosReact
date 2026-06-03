import { useState, useEffect } from 'react'
import axios from 'axios'
import styles from './ListaRecados.module.css'

const ListaRecados = () => {
  const [recados, setRecados] = useState([])
  const [titulo, setTitulo] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    axios.get('http://localhost:3001/recados')
      .then((resposta) => {
        setRecados(resposta.data)
        setCarregando(false)
      })
      .catch((erro) => {
        console.log('Erro ao buscar recados:', erro)
        setCarregando(false)
      })
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()

    axios.post('http://localhost:3001/recados', { titulo, mensagem })
      .then((resposta) => {
        setRecados([...recados, resposta.data])
        setTitulo('')
        setMensagem('')
      })
  }

  const excluirRecado = (id) => {
    axios.delete(`http://localhost:3001/recados/${id}`)
      .then(() => {
        setRecados(recados.filter((r) => r.id !== id))
      })
  }

  return (
    <div className={styles.container}>
      <h2>Lista de Recados</h2>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div>
          <label>Título: </label>
          <input
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
          />
        </div>
        <div>
          <label>Mensagem: </label>
          <input
            type="text"
            value={mensagem}
            onChange={(e) => setMensagem(e.target.value)}
          />
        </div>
        <button className={styles.botaoCadastrar} type="submit">Cadastrar</button>
      </form>

      {carregando ? (
        <p>Carregando...</p>
      ) : (
        <div>
          {recados.length === 0 && (
            <p className={styles.vazio}>Nenhum recado ainda</p>
          )}

          {recados.map((recado) => (
            <div key={recado.id} className={styles.recado}>
              <strong>{recado.titulo}</strong>
              <p>{recado.mensagem}</p>
              <button
                className={styles.botaoExcluir}
                onClick={() => excluirRecado(recado.id)}
              >
                Excluir
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ListaRecados
