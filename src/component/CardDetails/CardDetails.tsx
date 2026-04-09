
import { Button } from '@src/components/ui/button'
import { ProductItem } from '@src/types/ProductDetails.type'
import Image from 'next/image'
import React from 'react'
import Productslider from '../productslider/productslider'
import AddCartBtn from '../productcart/AddCartBtn'

export default function CardDetails({Detailscard}:{Detailscard:ProductItem}) {
  
 const {imageCover,title,price,ratingsAverage,category:{name},description,images,_id}=Detailscard

  return <>
  <div className='w-3/4 mx-auto'>
    <div className='grid grid-cols-12 items-center gap-24'>
        <div className='col-span-4'>
        <Productslider key={_id} images={images}/>
        </div>
        <div className='col-span-8'>
          <h1 className='mb-3'>{title}</h1>
          <p className='mb-3'>{description}</p>
          <div className='mb-3 flex justify-between items-center' >
            <span>{price}EGP</span>
            <span><i className='fa-solid fa-star rating-color'></i>{ratingsAverage}</span>
          </div>
          <AddCartBtn id={_id}/>        
        </div>
    </div>
  </div>
  </>
}
