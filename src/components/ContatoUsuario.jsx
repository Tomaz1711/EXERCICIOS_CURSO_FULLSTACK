import React from 'react'

const ContatoUsuario = (props) => {
    const {nome, email, telefone} = props;
        return (
        <div>
            <h1>Contato do Usuário</h1>
            <p>Nome: {nome}</p>
            <p>Email: {email}</p>
            <p>Telefone: {telefone}</p>
        </div>)
  
        }
    
export default ContatoUsuario