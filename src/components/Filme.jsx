import React from 'react'

const Filme = (props)=> {
  return (
    <div>
        <h1>Filmes:</h1>
        <h1> Titulo:{props.nome} </h1>
        <h2> diretor: {props.diretor} </h2>
        <h3> ano: {props.ano} </h3>   
    </div>
  )
}

export default Filme