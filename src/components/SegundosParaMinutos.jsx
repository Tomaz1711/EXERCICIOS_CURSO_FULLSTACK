import React from 'react'

const SegundosParaMinutos = (props) => {

const minutos = props.segundos / 60;
  return (
    <div>
        <h1> A conversão de {props.segundos} segundos é de {minutos} minuto </h1>
    </div>
  )
}

export default SegundosParaMinutos