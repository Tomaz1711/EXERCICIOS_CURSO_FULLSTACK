import React from 'react'
import FilmeDetalhado from './FilmeDetalhado';
const ListaDeFilmes = () => {
    const filmes = [
        { id:1, titulo: 'O Senhor dos Anéis', genero: 'Ação', ano: 2001 },
        { id:2, titulo: 'Matrix', genero: 'Ficção', ano: 1999 },
        { id:3, titulo: 'A Origem', genero: 'Ficção', ano: 2010 }
    ];

  return (
    <div>
        <h1>Lista De Filmes</h1>
        {
            filmes.map ((filme ,index) => (
               <FilmeDetalhado key = {index} titulo = {filme.titulo} genero = {filme.genero} ano = {filme.ano} />
            ))
        }
    </div>
  )}


export default ListaDeFilmes