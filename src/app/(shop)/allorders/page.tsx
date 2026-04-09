'use client'

import getAllOrder from '@src/OrderAction/OrderAction'
import { allorders, product } from '@src/types/order.type'
import React, { useEffect, useState } from 'react'

export default function Allorders() {

  const [orders,setOrders] = useState<product[]>([])
  const [loading,setLoading] = useState(false)

  useEffect(()=>{
    fetchOrders()
  },[])

  async function fetchOrders(){
    setLoading(true)
    const data:allorders = await getAllOrder()
    setOrders(data.data)
    setLoading(false)
  }

  if(loading) return <p className="text-center mt-10">Loading orders...</p>

  return (
    <div className="w-3/4 mx-auto space-y-6">

      {orders.map((order)=>(
        <div key={order._id} className="border rounded-lg p-5 shadow">

          {/* Order Info */}
          <div className="mb-4">
            <p><b>Order ID:</b> {order._id}</p>
            <p><b>Payment:</b> {order.paymentMethodType}</p>
            <p><b>Paid:</b> {order.isPaid ? "Yes" : "No"}</p>
            <p><b>Total:</b> {order.totalOrderPrice}</p>
          </div>

          {/* Products */}
          <div className="space-y-3">
            {order.cartItems.map((item)=>(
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
      ))}

    </div>
  )
}        