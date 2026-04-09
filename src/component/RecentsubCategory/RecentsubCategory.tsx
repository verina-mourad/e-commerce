'use client';

import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { category, Category } from "@src/types/subcategory.type";
import Link from "next/link";

export default function RecentSubCategory() {

  // نرجع Promise مباشرة
  const getAllSubCategory = () => 
    axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/subcategories`);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["subcategories"],
    queryFn: getAllSubCategory,
  });

  const productlist: category[] = data?.data || [];

  if (isError) return <p>Error loading subcategories...</p>;

  return (
    <div className="h-screen">
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <>     
          <h1 className="text-center mt-5 p-3 relative before:bg-green-500 before:w-full h-25% before:absolute">
            <span className="text-green-500">All</span> SubCategories
          </h1>
          <div className="flex-wrap flex py-8 gap-4 justify-center">
            {productlist?.map((subCategory) => (
              <div key={subCategory._id} className="w-1/6">
                <div className="product p-2 rounded-lg">
                  <Link href={`/specificSubCategory/${subCategory._id}`}>
                    <h3 className="text-green-500">{subCategory.name}</h3>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}