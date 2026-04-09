'use client'
import { getUserOrder } from '@src/OrderAction/OrderAction'
import { CartItem, userorder } from '@src/types/userorder.type'
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'


export default function UserOrder() {
const { cartId } = useParams<{ cartId: string }>() 
const [order, setOrder] = useState<userorder>()  
useEffect(() => {
    if (cartId) getAllOrder(cartId)
  }, [cartId])

  async function getAllOrder(cartId: string) {
    try {
      const data = await getUserOrder(cartId)
    setOrder(data)
    } catch (error) {
      console.error(error)
      console.log(error);
      
    }
  }

  return (
    <div>
  <h1 className="text-3xl mb-6">User Order</h1>

  {order && (
  <div className="border rounded-lg p-5 shadow">

    <div className="mb-4">
      <p><b>Order ID:</b> {order._id}</p>
      <p><b>Total:</b> {order.totalOrderPrice}</p>
    </div>

    <div className="space-y-3">
      {order.cartItems?.map((item: CartItem) => (
        <div key={item._id} className="flex gap-4 items-center border p-3 rounded">

          <img
            src={item.product.imageCover}
            className="w-16 h-16 object-cover"
          />

          <div>
            <h2 className="font-semibold">
              {item.product.title}
            </h2>

            <p>Price: {item.price}</p>
            <p>Quantity: {item.count}</p>
          </div>

        </div>
      ))}
    </div>

  </div>
)}
</div>
  )
}