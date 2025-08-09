import React from 'react'

const MensagemDoClima = (props) => {
    const { tipodeclima } = props; 
        if (tipodeclima === 'sol') {
        return (<h1>Hoje está um dia ensolarado!</h1> ) 
    }
        else if (tipodeclima === 'chuva') {
        return (<h1>Hoje está chovendo!</h1>)
        }
        else if (tipodeclima === 'nublado') {
        return (<h1>Hoje está nublado!</h1>)
        }
        // Desestruturação para extrair a propriedade tipodeclima diretamente de prop
  return (
    <div>
        {MensagemDoClima('sol')}
        {MensagemDoClima('chuva')}
        {MensagemDoClima('nublado')}  
    </div>
  )
}

export default MensagemDoClima