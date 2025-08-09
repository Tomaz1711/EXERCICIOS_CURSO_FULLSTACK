import React from 'react'

const SaudacaoComHorario = ({hora}) => {
        if (hora < 12){
            return (<h1>Bom dia!</h1>)
        }
        else if (hora => 12 && hora < 18 ){
            return (<h1>Boa tarde!</h1>)
        }
        else if (hora >= 18){
            return(<h1>Boa noite!</h1>)
        }

}

export default SaudacaoComHorario