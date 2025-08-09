import React from 'react'

const NomeCompleto = ({nome,sobrenome}) => {
  return (
    <div>
        <p>Seu nome completo é {nome} {sobrenome}</p>
    </div>
  )
}

export default NomeCompleto