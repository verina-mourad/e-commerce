'use client'
import { ClearCart, getCartData, removeProduct, UpdateProductQuantity } from '@src/cartAction'
import { Button } from '@src/components/ui/button'
import { CountContext } from '@src/CountProvider'
import { getUserToken } from '@src/getUserToken'
import { cart, CartData } from '@src/types/cart.type'
import { log } from 'console'
import Image from 'next/image'
import Link from 'next/link'
import React, { useContext, useEffect, useState } from 'react'

export default function Cart() {
  let countData=useContext(CountContext)
  const [cartloading,setcartloading]=useState(true)
  const [countLoading,setcountLoading]=useState(false)
  const [countDisabled,setcountDisabled]=useState(false)
  const [currentId,setcurrentId]=useState<string>()
  const[cart,setCart]=useState<cart>()
  // const token=await getUserToken()
  // console.log(token);  //server side
  useEffect(()=>{getAllCartData()},[])
  async function getAllCartData(){
    setcartloading(true)
    const data:CartData =await getCartData()
    console.log(data.data);
    setCart(data.data) 
    setcartloading(false)
  }

  async function deleteproduct(id:string) {
    const data=await removeProduct(id)
    console.log(data);
    setCart(data.data)
     const sum = data.data.products.reduce((total: number, item: { count: number }) => total + item.count, 0);            
        countData?.setcount(sum)
  }
  async function ClearCartData() {
    const data=await ClearCart()
    console.log(data);
    if(data.message=='success'){
      setCart(undefined)       
      countData?.setcount(0)
    }
  }
  
  async function UpdateProductCount(id:string,count:number) {
    setcurrentId(id)
    setcountLoading(true)
    setcountDisabled(true)
    const data=await UpdateProductQuantity(id,count)
    console.log(data);
       if(data.status =='success'){
       const sum = data.data.products.reduce((total: number, item: { count: number }) => total + item.count, 0);            
                    countData?.setcount(sum)
    }
        setcountDisabled(false)
        setcountLoading(false)


    
  }

  
  return (
    <div>
      <h1 className='text-3xl'>Shop Cart</h1>
     {cartloading?<div className='bg-gray-300 fixed top-0 left-0 w-full h-full flex justify-center items-center'>
        <span className="loader"></span>
    </div>:
     <>
      {cart !=undefined && cart?.totalCartPrice !=0? <>
        <h2 className='text-2xl text-red-500'>Total price {cart?.totalCartPrice}</h2>
        <Button onClick={ClearCartData}  className='bg-red-500 p-5 rounded-3xl float-right '>clear cart</Button>
        <div className='clear-both'></div>
      <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default dark my-5">
  <table className="w-full text-sm text-left rtl:text-right text-body">
    <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium">
      <tr>
        <th scope="col" className="px-16 py-3">
          Image
        </th>
        <th scope="col" className="px-6 py-3 font-medium">
          Product
        </th>
        <th scope="col" className="px-6 py-3 font-medium">
          Qty
        </th>
        <th scope="col" className="px-6 py-3 font-medium">
          Price
        </th>
        <th scope="col" className="px-6 py-3 font-medium">
          Action
        </th>
      </tr>
    </thead>
    <tbody>
      {cart?.products.map((product)=>{
        return    <tr key={product._id} className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium">
        <td className="p-4">
          <Image src={product.product.imageCover} width={100} height={100} className="w-16 md:w-24 max-w-full max-h-full" alt={product.product.title} />
        </td>
        <td className="px-6 py-4 font-semibold text-heading">
          {product.product.title}
        </td>
        <td className="px-6 py-4">
          <form className="max-w-xs mx-auto">
            <label htmlFor="counter-input-1" className="sr-only">Choose quantity:</label>
            <div className="relative flex items-center">
              <button disabled={countDisabled} onClick={()=>UpdateProductCount(product.product._id,product.count-=1)} type="button" id="decrement-button-1" data-input-counter-decrement="counter-input-1" className="flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6">
              {product.count==1?<i className='fa-solid fa-trash'></i>:<svg className="w-3 h-3 text-heading cursor-pointer" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" /></svg>}
              </button>
              {countLoading && currentId==product.product._id ?<i className='fa-solid fa-spinner fa-spin'></i>:<span>{product.count}</span>}
              <button disabled={countDisabled} onClick={()=>UpdateProductCount(product.product._id,product.count+=1)} type="button" id="increment-button-1" data-input-counter-increment="counter-input-1" className="flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6 cursor-pointer">
                <svg className="w-3 h-3 text-heading" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-7 7V5" /></svg>
              </button>
            </div>
          </form>
        </td>
        <td className="px-6 py-4 font-semibold text-heading">
          {product.price}
        </td>
        <td className="px-6 py-4">
          <Button disabled={countDisabled} onClick={()=>deleteproduct(product.product._id )} className="bg-red-500 text-white cursor-pointer"><i className='fa-solid fa-trash'></i>delete</Button>
        </td>
      </tr>
      })}
   
    </tbody>
  </table>
      </div>
{cart && cart._id ? <div className='flex justify-center items-center'>
 <Link href={`/checkoutsession/${cart._id}`} className='m-2'>
  <Button className='bg-main p-5 w-1/2  text-center'>
    CheckOut Session
  </Button>
</Link>
<Link href={`/UserOrder/${cart._id}`}>
  <Button className='bg-red-500 p-5  w-1/2  text-center'>
    UserOrder
  </Button>
</Link>
</div>
 : (
  <Button disabled className='bg-gray-400 w-full rounded-3xl'>Checkout unavailable</Button>
)}      </>:
      <div className="p-4 mb-4 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
  <span className="font-medium">Danger alert!</span> Change a few things up and try submitting again.
</div>

      }
      </> 
      }

    </div>
  )
}
