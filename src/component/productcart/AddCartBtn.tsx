
import { AddproductTocart } from '@src/cartAction'
import { Button } from '@src/components/ui/button'
import { CountContext } from '@src/CountProvider'
import React, { useContext } from 'react'
import { toast } from 'sonner'

export default function AddCartBtn({id}:{id:string}) {

    const countData = useContext(CountContext)

    async function addproduct(id:string) {

        try{

            const data = await AddproductTocart({id})

            console.log(data)

            if (data.status == 'success') {

                toast.success(data.message,{position:'top-center'})

               const sum = data?.data?.products?.reduce(
    (total:number, item:{count:number}) => total + item.count,
    0
) || 0

                countData?.setcount(sum)

            } else {

                toast.error('Incorrect Id',{position:'top-center'})

            }

        }catch(err){

            console.log(err)

            toast.error(
                'cart add product to cart without login',
                {position:'top-center'}
            )

        }
    }
    

    return (
        <Button
            onClick={()=>addproduct(id)}
            className='bg-main w-full rounded-3xl cursor-pointer'
        >
            Add to cart
        </Button>
    )
}