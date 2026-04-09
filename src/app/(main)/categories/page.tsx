import Categorylist from '@src/component/Categorylist/Categorylist';
import { Homeloading } from '@src/component/Homeloading/Homeloading';
import { category, categoryproduct } from '@src/types/category.type';
import React from 'react';

export default async function Page() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/categories`);
    const data: category = await res.json();
    console.log(data.data);

const productList: categoryproduct[] = Array.isArray(data.data) ? data.data : [];

    if (!productList || productList.length === 0) {
        return <Homeloading />;
    }

    return (
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-4'>
            {productList.map((product) => (
                <Categorylist key={product._id} product={product} />
            ))}
        </div>
    );
}