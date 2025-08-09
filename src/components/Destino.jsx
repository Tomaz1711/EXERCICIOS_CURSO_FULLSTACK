import React from 'react'

const Destino = (pais) => {
    if (pais === "BR") {
        return (
            <div>
                <h1>Destino: Brasil</h1>
            </div>
        )
    }
    else {
        return (
            <div>
                <h1>Exterior!</h1>
            </div>
        )
    }
  return (
    <div>
        {Destino(pais)}
    </div>
  )
}

export default Destino