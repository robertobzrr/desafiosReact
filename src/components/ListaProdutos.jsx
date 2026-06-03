import { useState, useEffect } from 'react'
import axios from 'axios'

const ListaProdutos = () => {
  const [produtos, setProdutos] = useState([])

  useEffect(() => {
    axios.get('http://localhost:3001/produtos')
      .then((resposta) => {
        setProdutos(resposta.data)
      })
      .catch((erro) => {
        console.log('Erro ao buscar produtos:', erro)
      })
  }, [])

  const removerProduto = (id) => {
    axios.delete(`http://localhost:3001/produtos/${id}`)
      .then(() => {
        setProdutos(produtos.filter((p) => p.id !== id))
      })
  }

  return (
    <div>
      <h2>Lista de Produtos</h2>
      <ul>
        {produtos.map((produto) => (
          <li key={produto.id}>
            {produto.nome} - R$ {produto.preco}
            <button onClick={() => removerProduto(produto.id)}>🗑 Remover</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ListaProdutos
