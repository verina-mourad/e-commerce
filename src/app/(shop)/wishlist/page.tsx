'use client'

import { faTrash } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import AddCartBtn from '@src/component/productcart/AddCartBtn'
import Productslider from '@src/component/productslider/productslider'
import { Button } from '@src/components/ui/button'
import { product } from '@src/types/products.type'
import { wishData } from '@src/types/whishlist.type'
import WhishlistAction, { removeWishlist } from '@src/whishlistAction/whishlistAction'
import React, { useEffect, useState } from 'react'

export default function Wishlist() {
  const [products, setProducts] = useState<product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getAllWishList()
  }, [])

  async function getAllWishList() {
    setLoading(true)
    try {
      const data: wishData = await WhishlistAction()
      setProducts(data.data)
          setLoading(false)

    } catch (err) {
      console.error(err)
    } 
  }
  async function removeproduct(_id:string) {
    setLoading(true)
    try {
      await removeWishlist({ _id })
     
  setProducts((prev) =>
      prev.filter((product) => product._id !== _id)
    )

    } catch (err) {
      console.error(err)
    } finally{
        setLoading(false)

    }
  }

  if (loading) return <p className="text-center mt-10">Loading wishlist...</p>

  return <>
  {products && products.length > 0 ? (
  products.map((product) => {
    const { images, title, _id, price, ratingsAverage, description } = product
    return (<div key={_id}>

          <div  className="w-3/4 mx-auto border p-4 rounded-lg">
            <div className="grid grid-cols-12 items-center gap-6">
              <div className="col-span-4">
                {/* <Productslider  key={_id} images={images} /> */}

              </div>
              <div className="col-span-8">
                <div className='flex justify-between'>
                 <h1 className="text-xl font-bold mb-2">{title}</h1>
                  <Button onClick={()=>{removeproduct(_id)}} className='bg-red-500'><FontAwesomeIcon icon={faTrash} className='px-0.5' /></Button>
                </div>
                <p className="mb-3">{description}</p>
                <div className="flex justify-between items-center mb-3">
                  <span className="font-semibold">{price} EGP</span>
                  <span className="flex items-center gap-1">
                    <i className="fa-solid fa-star rating-color"></i>
                    {ratingsAverage}
                  </span>
                </div>
              </div>
            </div>
            <AddCartBtn id={_id}/>
          </div>
        </div>
        )
    
  })
) : (
  <p className="text-center mt-10">No products in wishlist.</p>
)}
  </>
}