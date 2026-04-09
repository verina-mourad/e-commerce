'use client'
import Image from 'next/image';
import React from 'react'
import Slider from 'react-slick';

export default function Productslider({ images }: { images: string[] }) {

  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <Slider {...settings}>
      {images.map((image, index) => (
        <div key={index}>
          <Image
            width={1000}
            height={1000}
            src={image}
            alt={`slider-${index}`}
            className='w-full h-96 object-cover'
          />
        </div>
      ))}
    </Slider>
  );
}