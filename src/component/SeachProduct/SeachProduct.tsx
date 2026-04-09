'use client'
import { Input } from '@src/components/ui/input'
import { product } from '@src/types/products.type'
import React, { useState } from 'react'
import Cardproduct from '../Cardproduct/Cardproduct'

export default function SeachProduct({products}:{products:product[]}) {
    const [Query, setQuery] = useState('')
    const filterData=products.filter(item=>item.title.toLowerCase().includes(Query.toLowerCase()))
    // const finalData=filterData.length>0?filterData:products
  return <>
  <Input placeholder='search product' className='m-2' onChange={(e)=>setQuery(e.target.value)}/>
      {Query === '' && (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {products.map((product) => (
            <Cardproduct key={product._id} product={product} />
          ))}
        </div>
      )}

      {Query !== '' && filterData.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {filterData.map((product) => (
            <Cardproduct key={product._id} product={product} />
          ))}
        </div>
      )}

      {Query !== '' && filterData.length === 0 && (
        <p className="text-center text-red-600">No results found</p>
      )}

  
  </>
}
 