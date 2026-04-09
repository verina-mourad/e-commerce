import CardDetails from '@src/component/CardDetails/CardDetails';
import { ProductDetails, ProductItem } from '@src/types/ProductDetails.type';
import { product } from '@src/types/products.type'
import { log } from 'console'
import React from 'react'

export default async function page({params}:{params:{id:string}}) {
const {id}= await params
console.log(id);    

const res= await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
  const data:ProductDetails= await res.json()
    const productDetailscard: ProductItem=data.data
    

return <>
  <div className='container mx-auto'>
    <CardDetails Detailscard={productDetailscard} />
  </div>
  </>
}
