import BrandsCart from "@src/component/BrandsCart/BrandsCart"
import { branddetails, product } from "@src/types/branddetails.type"

export default async function page({params}:{params:{id:string}}) {

const {id} = params

const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/brands/${id}`)

if(!res.ok){
  return <h1>Error loading brand</h1>
}

const data:branddetails = await res.json()

const BrandsDetail:product = data.data

return (
  <>
    <BrandsCart BrandsDetail={BrandsDetail}/>
  </>
)
}