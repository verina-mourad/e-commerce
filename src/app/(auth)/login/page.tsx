'use client'

import React, { useContext } from 'react'
import { Button } from '@src/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@src/components/ui/form'
import { Input } from '@src/components/ui/input'
import { useForm } from 'react-hook-form'
import * as z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from "sonner"
import { redirect, useRouter } from 'next/navigation'
import Link from 'next/link'
import { sign } from 'crypto'
import { signIn } from 'next-auth/react'
import { CartData } from '@src/types/cart.type'
import { CountContext } from '@src/CountProvider'
import { getUserToken } from '@src/getUserToken'
import { getCartData } from '@src/cartAction'

// ===== Zod schema =====
export default function Login() {
  let countData=useContext(CountContext)      
  const Route =useRouter()
const SchemaLogin = z.object({
  email: z.string().nonempty('Invalid email'),
   password: z.string().min(6, 'Password must be at least 6 characters')

})

type LoginType = z.infer<typeof SchemaLogin>

// ===== Login component =====

  const Loginform = useForm<LoginType>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(SchemaLogin)
  })

  // ===== Submit handler =====
  async function HandleLogin(value:LoginType) {
      // const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/signin`, {
      //   method: "POST",
      //   body: JSON.stringify(value), // Convert JS object → JSON string
      //   headers: { "Content-Type": "application/json" },
      // })
      // console.log(res);
      
      // const data = await res.json() // Convert response JSON string → JS object
      // console.log(data)

      // if (data.message) {
      //   toast.success("Registered successfully 🎉")
      //   Route.push('/')
      // } else {
      //   toast.error(data.message || "Registration failed")
      // } 
     const data=await signIn('credentials',{
        email:value.email,
        password:value.password,
        redirect:false,
        // callbackUrl:'/login'
      })
      console.log(data); 
      
     if(data?.ok){
  // toast
  toast.success("Logged in successfully 🎉");
  // const token:any=await getUserToken()
  const data:CartData = await getCartData();
  const sum = data.data.products.reduce((total,item)=>total+=item.count,0)

 countData?.setcount(sum) // تحديث count في الـ context

  Route.push("/products"); // بعد ما نحدث count
} else {
  toast.error(data?.error || "Login failed", {position:"top-center"});
}
}
  return <><div className='w-3/4 mx-auto'>
     <Form {...Loginform}>
      <form onSubmit={Loginform.handleSubmit(HandleLogin)} className="space-y-6">
        <FormField
          control={Loginform.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type='email' {...field} />
              </FormControl>
              <FormMessage/>
            </FormItem>
          )}
        />
        <FormField
          control={Loginform.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>password</FormLabel>
              <FormControl>
                <Input type='password' {...field} />
              </FormControl>
              <FormMessage/>
            </FormItem>
          )}
        />
          <Button className='cursor-pointer bg-amber-500 w-full' type="submit">login</Button>
      </form>
    </Form>
   </div>
  </>
  
}