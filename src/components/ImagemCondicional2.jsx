import React from 'react'
import divertidamente from '../assets/divertidamente.png'
import Logo from '../assets/logo.png'

const ImagemCondicional2 = (tipoImagem) => {
    if (tipoImagem === 'LOGO') {
        return (
            <div>
                <img src="/Logo.png" alt=" " />
            </div>
        )
    }else if (tipoImagem === 'PERSONAGEM') {
        return (
            <div>
                <img src="/divertidamente.jpg" alt=" " />
            </div>
        )
    }
  return (
    <div>
       {ImagemCondicional2 ('LOGO') }
       {ImagemCondicional2 ('PERSONAGEM') }   
    </div>
  )
}

export default ImagemCondicional2