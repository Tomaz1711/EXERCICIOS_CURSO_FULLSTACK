import React from 'react'

const MensagemNota = (props) => {
    const { nota } = props;
    if (nota >= 7) {
        return <h1>Parabéns, você foi aprovado com nota!</h1>;
    }else if (nota >= 5 && nota < 7) {
        return <h1>Você está de recuperação com nota.</h1>;
    } else if (nota < 5) {
        return <h1>Infelizmente você foi reprovado com nota.</h1>;
    }
}
export default MensagemNota