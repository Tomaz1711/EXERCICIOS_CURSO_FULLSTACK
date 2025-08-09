import React from 'react'

const Produto = ({nome,preco,categoria}) => {
  return (
    <div>
        <h1>Produto: {nome}</h1>
        <h2>Preco: R$ {preco.toFixed(2)}</h2>
        <h3>Categoria: {categoria}</h3>
    </div>
  )
}

export default Produto  