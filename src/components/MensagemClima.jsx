import React from 'react'

const MensagemClima = (props) => {

if (props.clima === "Sol") {
  return (
    <div>
      <h1>Dia de Praia!</h1>
    </div>
  )}
else if (props.clima === "Chuva") {
  return (
    <div>
      <h1>Dia de Cinema!</h1>
    </div>
  )}
  return (
    <div>
        {MensagemClima("Sol")}
        {MensagemClima("Chuva")}
    </div>
  )
}

export default MensagemClima