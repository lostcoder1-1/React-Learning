import React from 'react'

export default function SelectedProduct({product, closePopup}) {
  return (
    <div style={{border:"2px solid black", width:"200px"}}>
        <h1>{product.name}</h1>

    </div>
  )
}
