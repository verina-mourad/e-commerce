'use server'

import { getUserToken } from "@src/getUserToken"

export async function checkoutPayment(
  cartId: string,
  shippingAddress: { details: string; phone: string; city: string }
) {

  const token: any = await getUserToken()

  if (!token) {
    throw new Error("User not authenticated")
  }

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/orders/checkout-session/${cartId}?url=${process.env.NEXTAUTH_URL}`,
    {
      method: "POST",
      body: JSON.stringify({
        shippingAddress
      }),
      headers: {
        token: token,
        "content-type": "application/json"
      }
    }
  )

  const data = await res.json()

  return data
}

export default async function getAllOrder(){
  const token:any=await getUserToken()
  if (!token) {
    throw new Error("User not authenticated")
  }
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/orders`,
    {
      headers: {
        token: token,
      }
    }
  )
  const data=res.json()
  return data
}
export  async function getUserOrder(cartId: string){
  const token:any=await getUserToken()
  if (!token) {
    throw new Error("User not authenticated")
  }
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/orders/${cartId}`,
    
  )
  const data=await res.json()
  return data
}