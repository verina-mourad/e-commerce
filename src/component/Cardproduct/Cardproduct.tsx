import React from 'react'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@src/components/ui/card'
import Image from 'next/image'
import { product } from '@src/types/products.type'
import { Button } from '@src/components/ui/button'
import Link from 'next/link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart, faStar } from '@fortawesome/free-solid-svg-icons'
import AddCartBtn from '../productcart/AddCartBtn'
import AddWhishList from '../AddWhishList/AddWhishList'
export default function Cardproduct({product}:{product:product}) {
 const {imageCover,title,price,ratingsAverage,category:{name},_id}=product
 return <>
<Card className='relative'>
 <AddWhishList id={_id}/>
 <Link href={`/products/`+_id}> 
 <CardHeader>
  <Image width={200} height={100} src={imageCover} alt={title} className='h-96 object-cover '/>
  </CardHeader>
  <CardContent>
    <CardTitle>{name}</CardTitle>
    <CardTitle>{title.split(' ').slice(0,2).join(' ')}</CardTitle>
    <div className='flex justify-between items-center'>
      <span>{price}EGP</span>
      <span>    <FontAwesomeIcon icon={faStar} className='text-yellow-500 px-0.5' />{ratingsAverage}</span>
    </div>
  </CardContent>
  <CardFooter>
  <AddCartBtn id={_id}/>
  </CardFooter></Link>
</Card>
  </>
}
