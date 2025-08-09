import React from 'react'

const FilmeDetalhado = (props) => {
  return (
    <div>
        <h1>Detalhes do Filme</h1>
        <p>{props.titulo}</p>
        <p>{props.genero}</p>
        <p>{props.ano}</p>
    </div>
  )
}

export default FilmeDetalhado