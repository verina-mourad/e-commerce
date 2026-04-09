'use client'
import { faHeart } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { getUserToken } from '@src/getUserToken'
import { AddProducttoWhishlist } from '@src/whishlistAction/whishlistAction'
import Link from 'next/link'
import React from 'react'
import { toast } from 'sonner'

export default function AddWhishList({id}:{id:string}) {
  async function addProduct(id:string) {
  try{
   const data =await AddProducttoWhishlist(id)
    console.log(data);
    if (data.status=='success') {
                toast.success(data.message,{position:'top-center'})
            } else{
                toast.error('Incorrect Id',{position:'top-center'})
            }
    
  }catch(err){
            console.log(err);
            toast.error('cart add product to cart without login',{position:'top-center'})

  }}
  return <>
<button onClick={()=>addProduct(id)}>
 <FontAwesomeIcon
   icon={faHeart}
   className='absolute end-2 text-xl hover:text-yellow-400'
 />
</button>
  </>
}
