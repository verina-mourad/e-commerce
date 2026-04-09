import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@src/components/ui/card'
import React from 'react'
import AddWhishList from '../AddWhishList/AddWhishList'
import Link from 'next/link'
import Image from 'next/image'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import AddCartBtn from '../productcart/AddCartBtn'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import { categoryproduct } from '@src/types/category.type'

export default function Categorylist({product}:{product:categoryproduct}) {
    const {_id,name,image,createdAt,updatedAt} =product
    return <>
              <div className="p-6" key={_id}>
                 <Link href={`/categories/`+_id} 

                  className="flex items-center bg-white border border-gray-200 rounded-lg shadow-sm md:flex-row md:max-w-xl hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
                >
                  <Image  width={200} height={100}
                    className="object-cover  w-full rounded-t-lg h-96 md:h-48 md:w-48 md:rounded-none md:rounded-s-lg h-96 object-cover"
                    src={image}
                    alt={name}
                  />
                  
                  <div className="flex flex-col justify-between p-4 leading-normal">
                    <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                      {name}
                    </h5>
                    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                      Here are the biggest enterprise technology acquisitions of
                      2021 so far, in reverse chronological order.
                    </p>
                  </div>
                </Link>
              </div>
            
  </>
}
