import { product } from '@src/types/branddetails.type'
import Image from 'next/image'
import React from 'react'
import Productslider from '../productslider/productslider'
import AddCartBtn from '../productcart/AddCartBtn'

export default function BrandsCart({BrandsDetail}:{BrandsDetail:product}) {
    if(!BrandsDetail){
    return <h1>Loading...</h1>
  }
    const {_id,image,name}=BrandsDetail

  return (
   <div className='w-3/4 mx-auto'>
     <div className='grid grid-cols-12 items-center gap-24'>
         <div className='col-span-4'>
         <Image src={image} alt={name}/>
         </div>
         <div className='col-span-8'>
           <h1 className='mb-3'>{name}</h1>
           <AddCartBtn id={_id}/>        
         </div>
     </div>
   </div>
  )
}