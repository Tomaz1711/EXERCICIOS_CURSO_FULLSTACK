import React from 'react'

const AnimalFavorito = (props) => {
    const {animal} = props;

    if (animal === 'cachorro') {
        return (<h1>Eu amo cachorros!</h1>)
    }
    else if (animal === 'gato'){
        return (<h1>Eu amo gatos!</h1>)
    }
    else if (animal === '') {
        return (<h1>Eu amo todos os animais!</h1>)
    }

  return (
    <div>
        {AnimalFavorito('cachorro')}
        {AnimalFavorito('gato')}
        {AnimalFavorito('')}
    </div>
  )
}

export default AnimalFavorito