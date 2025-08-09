import React from 'react'
import  {ImagemAsset} from '../assets/baixados.jpg'

const GaleriaPublica = () => {
  return (
    <div>
        <h1>Galeria Pública</h1>
        <img src="/baixados.jpg" alt="Imagem 1" />
        <img src={ImagemAsset} alt="Imagem 2" />

    </div>
  )
}

export default GaleriaPublica