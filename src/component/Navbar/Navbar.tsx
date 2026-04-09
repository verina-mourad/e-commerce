'use client'
import { NavigationMenu, NavigationMenuContent, 
  NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, 
  navigationMenuTriggerStyle} 
  from '@src/components/ui/navigation-menu'
import { CountContext } from '@src/CountProvider'
import { cn } from '@src/lib/utils'
import { log } from 'console'
import { signOut, useSession } from 'next-auth/react'
import { Content } from 'next/font/google'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import path, { relative } from 'path'
import React, { useContext } from 'react'
import { FiSun } from "react-icons/fi";
import { FaRegMoon } from "react-icons/fa";
import { ThemeContext } from '@src/Context/ThemeContext/ThemeContext'


export default function Navbar() {
  const {data,status}=useSession()
  console.log(data );
  const pathName:string=usePathname()
  const countData=useContext(CountContext)
  console.log(countData?.count); 
  const theme=useContext(ThemeContext)
  
  const Navigatelist:{path:string,Content:string,protected:boolean}[]=[
    {path:'/products',Content:'products',protected:false}, 
    {path:'/categories',Content:'categories',protected:false}, 
    {path:'/brands',Content:'brands',protected:false}, 
    {path:'/wishlist',Content:'wishlist',protected:false}, 
    // {path:'/cart',Content:'cart',protected:true}, 
    {path:'/allorders',Content:'orders',protected:true}, 
  ]
  const NavigateAuthlist:{path:string,Content:string}[]=[
    {path:'/login',Content:'login'}, 
    {path:'/register',Content:'register'}, 
  ]
  
  function logout(){
    signOut({
      callbackUrl:'/login'
    })
  }
  return <>
  <NavigationMenu className='max-w-full dark:text-white flex justify-between shadow-2xl p-5 ' viewport={false}>
  <NavigationMenuList  >
    <NavigationMenuItem className='p-5'>
    <NavigationMenuLink asChild>
      <Link href={'/'}>
      <Image src={'/images/freshcart-logo.svg'} alt='logo' width={100} height={100}/>
      </Link>
    </NavigationMenuLink>
    </NavigationMenuItem>
 
 {Navigatelist.map((item)=>{
  return    <NavigationMenuItem className='p-5' key={item.path}>
    {item.protected&&status=='authenticated'&&
     <NavigationMenuLink asChild>
          <Link className={pathName== item.path?'text-main':''} href={item.path}>{item.Content}</Link>
          </NavigationMenuLink>
    }
    {!item.protected&&
     <NavigationMenuLink asChild>
          <Link className={pathName== item.path?'text-main':''} href={item.path}>{item.Content}</Link>
          </NavigationMenuLink>
    }
    
            
    </NavigationMenuItem>
 })}
 {
  status=='authenticated'&&  
          <NavigationMenuLink asChild className={cn(navigationMenuTriggerStyle())}>
          <Link className={`dark:text-wh`} href={'/cart'}>Cart
          <span className='absolute -top-2 -right-1.5 bg-red-400 w-5 h-5 rounded-full flex justify-center items-center'>{countData?.count}</span>
          </Link>
          </NavigationMenuLink>
 }
  </NavigationMenuList>
 
  <NavigationMenuList>
 {status=='authenticated'?
<>
  <NavigationMenuItem>
  <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
    <span className='bg-red-400 p-5'>hello{data?.user.name}</span>
    </NavigationMenuLink>
    </NavigationMenuItem>
  <NavigationMenuItem>
  <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
    <span onClick={logout}>Logout</span>
    </NavigationMenuLink>
    </NavigationMenuItem>
      <NavigationMenuItem>
  <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
<span onClick={theme?.toggleTheme}>
  {theme?.isDark ? <FiSun /> : <FaRegMoon />}
</span>
    </NavigationMenuLink>
    </NavigationMenuItem>
</>:
<>
 {NavigateAuthlist.map((item)=>{
   return    <NavigationMenuItem key={item.path} className={navigationMenuTriggerStyle()}>
             <NavigationMenuLink asChild >
          <Link href={item.path}>{item.Content}</Link>
          </NavigationMenuLink>
    </NavigationMenuItem>
 })}
</>

}

 
 
 </NavigationMenuList>
  
</NavigationMenu>
  </>
}
