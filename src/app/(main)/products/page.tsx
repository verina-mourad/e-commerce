import Cardproduct from '@src/component/Cardproduct/Cardproduct';
import { Homeloading } from '@src/component/Homeloading/Homeloading';
import Mainslider from '@src/component/MainSlider/Mainslider';
import SeachProduct from '@src/component/SeachProduct/SeachProduct';
import { product, productData} from '@src/types/products.type';
import { log } from 'console'
import React, { Suspense } from 'react'

export default async function page() {
  const res= await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/products`)
  const data:productData= await res.json()
  console.log(data);
  const productlist: product[]=data.data
   if (!productlist) {
    return <div>Loading...</div>
  }
  return <> 
      <Suspense fallback={<Homeloading/>}>
        <Mainslider/>
      <h1>home</h1>
      <SeachProduct products={productlist} />
      </Suspense>
  
  </>
}
