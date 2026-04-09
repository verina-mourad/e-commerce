'use client'

import { categorydetails, product } from "@src/types/categoryDetails.type";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function CategoryDetails() {

  const params = useParams();
  const id = params.id;

  const [category,setCategory] = useState<product |null>(null);
  const [subcategories,setSubcategories] = useState([]);

  useEffect(()=>{

    // category details
    fetch(`https://ecommerce.routemisr.com/api/v1/categories/${id}`)
    .then(res=>res.json())
    .then(data=>setCategory(data.data))

    // subcategories
    fetch(`https://ecommerce.routemisr.com/api/v1/categories/${id}/subcategories`)
    .then(res=>res.json())
    .then(data=>setSubcategories(data.data))

  },[id])

  return (
    <div>

      {/* category details */}
      <h1>{category?.name}</h1>
      <img src={category?.image} width={200}/>

      

    </div>
  );
}