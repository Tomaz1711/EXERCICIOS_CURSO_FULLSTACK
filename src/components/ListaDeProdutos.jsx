import React from 'react'
import Produto from './Produto.jsx'

const ListaDeProdutos = ({produtos}) => {
    return (
    <div>
        {
        produtos.map((produto, index) => (
            <Produto key = {index} nome = {produto.nome} preco = {produto.preco} categoria = {produto.categoria} />
        ))}
    </div>
  )
}

export default ListaDeProdutos