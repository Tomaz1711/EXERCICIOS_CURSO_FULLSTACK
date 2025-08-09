import React from 'react'

const StatusConexao = ({online}) => {
    return (online? "Conectado" : "Desconectado")
}

export default StatusConexao