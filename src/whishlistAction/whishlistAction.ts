'use server'
import { getUserToken } from '@src/getUserToken'
import React from 'react'

export default async function WhishlistAction() {
    const token:any= await getUserToken()
    if(!token){
    throw new Error("User not authenticated")
    }
    const res=await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/wishlist`,{
        headers:{
            token:token
        }
    })
    const data=await res.json()
  return data

}
  export async function AddProducttoWhishlist(id:string) {
    const token:any =await getUserToken()
    if (!token) {
      throw new Error('User not authenticated')
    }
    const res=await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/wishlist`,{
        method:'POST',
        body:JSON.stringify({
            productId:id
        }),
         headers:{
            token:token,
            'content-type':'application/json'
        }
    })
    const data=await res.json()
    return data

  }
  export async function removeWishlist({_id}:{_id:string}) {
    const token:any =await getUserToken()
    if (!token) {
      throw new Error('User not authenticated')
    }
    const res=await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/wishlist/${_id}`,{
        method:'delete',
         headers:{
            token:token}
    })
      if (!res.ok) {
    throw new Error('Failed to remove product')
  }
    const data=await res.json()
    return data

  }
