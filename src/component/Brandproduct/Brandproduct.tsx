import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@src/components/ui/card'
import { product } from '@src/types/brand.type'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import AddCartBtn from '../productcart/AddCartBtn'
import AddWhishList from '../AddWhishList/AddWhishList'
import { faStar } from '@fortawesome/free-solid-svg-icons'

export default function Brandproduct({brand}:{brand:product}) {
    const {_id,name,image,createdAt}=brand
  return <>
         <div className="flex flex-wrap justify-center ">
              <div className="p-6" key={_id}>
                <Link
                  href={`/brands/`+_id}
                  className="flex flex-col items-center bg-white border border-gray-200 rounded-lg shadow-sm md:flex-row md:max-w-xl hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
                >
                  <Image width={200} height={100}
                    className="object-contain w-full rounded-t-lg h-96 md:h-48 md:w-48 md:rounded-none md:rounded-s-lg"
                    src={image}
                    alt={name}
                  />
                  <div className="flex flex-col justify-between p-4 leading-normal">
                    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                      Here are the biggest enterprise technology acquisitions of
                      2021 so far, in reverse chronological order.
                    </p>
                  </div>
                </Link>
              </div>


</div>

  </>
}
