import { product } from '@src/types/categoryDetails.type'
import React from 'react'

export default async function CategoryDetails({products}:{products:product}) {
 const {name,image}=products
  return (
    <div>
      <h1>{name}</h1>
      <img src={image} alt={name}/>
    </div>
  )
}