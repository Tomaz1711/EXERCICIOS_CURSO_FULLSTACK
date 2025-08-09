import React from 'react'

const CorFavorita = ({cor}) => {
  return (
    <div
        style = {{
            width: "100px",
            height:"100px",
            backgroundColor:cor,
            border:"1px solid black"
           }}
        
    ></div>
  )
}

export default CorFavorita