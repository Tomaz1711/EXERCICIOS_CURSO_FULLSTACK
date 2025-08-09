import React from 'react'
import {ImagemAsset} from '../assets/baixados.jpg'

const GaleriaDeImagens = () => {
  return (
    <div>
        <h1>Galeria de Imagens</h1>
        <img src = "/baixados.jpg" alt=" " />
        <img src ={ImagemAsset} alt=" " />
    </div>
  )
}

export default GaleriaDeImagens