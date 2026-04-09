import Brandproduct from '@src/component/Brandproduct/Brandproduct'
import { brand, product } from '@src/types/brand.type'
import Link from 'next/link'
import React from 'react'

export default async function page() {
  const res=await fetch(`https://ecommerce.routemisr.com/api/v1/brands`)
  const data:brand=await res.json()
  const brandlist:product[]=data.data
  return <>
  <div>

  {brandlist.map((brand)=>(
    <Brandproduct key={brand._id} brand={brand}/>
  ))}
  </div>
  </>
}
