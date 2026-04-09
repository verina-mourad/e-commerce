import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images:{
    remotePatterns:[{
      protocol:'https',
      hostname:'ecommerce.routemisr.com',
      pathname:'/Route-Academy-products/**'
    },
    {
      protocol:'https',
      hostname:'ecommerce.routemisr.com',
      pathname:'/Route-Academy-categories/**'
    },
    {
      protocol:'https',
      hostname:'ecommerce.routemisr.com',
      pathname:'/Route-Academy-brands/**'
    },
  ]
  }
};

export default nextConfig;


"https://ecommerce.routemisr.com/Route-Academy-products/1680403266739-cover.jpeg"
 "https://ecommerce.routemisr.com/Route-Academy-categories/1681511452254.png"
 'https://ecommerce.routemisr.com/Route-Academy-brands/1678286824747.png'