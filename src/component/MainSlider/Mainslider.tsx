'use client'
import Image from 'next/image';
import { Arrow } from 'radix-ui/internal';
import React from 'react'
import Slider from "react-slick";
export default function Mainslider() {
    var settings = {
       dots: true,
       infinite: true,
       speed: 500,
       slidesToShow: 1,
       slidesToScroll: 1,
       arrows: false
     };
  return <>
    <div className='grid grid-cols-12'>
          <div className='col-span-10'>
  <Slider {...settings}>
    <div>
        <Image width={1000} height={1000} src='/images/slider-image-1.jpeg' alt='slider1' className='w-full h-96 object-cover'/>
      </div>
          <div >
        <Image width={1000} height={1000} src='/images/slider-image-2.jpeg' alt='slider2' className='w-full h-96 object-cover'/>
      </div>
          <div >
        <Image width={1000} height={1000} src='/images/slider-image-3.jpeg' alt='slider2' className='w-full h-96 object-cover'/>
      </div>
    </Slider>
      </div>
      <div className='col-span-2'>
     <div className='flex flex-col'>
    
    <Image
      width={200}
      height={500}
      src='/images/slider-image-2.jpeg'
      alt='side1'
      className='w-full h-48 object-cover'
    />

    <Image
      width={200}
      height={500}
      src='/images/slider-image-3.jpeg'
      alt='side2'
      className='w-full h-48 object-cover'
    />

  </div>
</div>
       
    </div>

  </>
}
