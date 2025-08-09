import React from 'react'
import Filme from './Filme'

const ListaFilmes= () => {
    const filmes = [
        { nome: 'O Senhor dos Anéis', diretor: 'Peter Jackson', ano: 2001 },
        { nome: 'Matrix', diretor: 'Lana Wachowski, Lilly Wachowski', ano: 1999 },
        { nome: 'A Origem', diretor: 'Christopher Nolan', ano: 2010 }
    ];
  return (
    <div>
        <h1>Lista de Filmes</h1>
        {
            filmes.map((filme, index) => (
                <Filme key={index} nome={filme.nome} diretor={filme.diretor} ano={filme.ano} />
            ))
        }
    
    </div>
  )

}

export default ListaFilmes