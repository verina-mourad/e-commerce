'use client'

import React from 'react'
import { Button } from '@src/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@src/components/ui/form'
import { Input } from '@src/components/ui/input'
import { useForm } from 'react-hook-form'
import * as z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from "sonner"
import { useRouter } from 'next/navigation'

// ===== Zod schema =====
export default function Register() {
  const Route =useRouter()
const SchemaRegister = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(15, 'Name must be less than 15 characters'),
  email: z.string().email('Invalid email'),
   password: z.string().min(6, 'Password must be at least 6 characters'),
  rePassword: z.string(),
  phone: z.string().regex(/^(\+2)?01[0125][0-9]{8}$/, "Invalid phone number")
}).refine((data) => data.password === data.rePassword, {
  path: ["rePassword"],
  message: "Password and confirm password do not match",
})

type RegisterType = z.infer<typeof SchemaRegister>

// ===== Register component =====

  const Registerform = useForm<RegisterType>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: ""
    },
    resolver: zodResolver(SchemaRegister)
  })

  // ===== Submit handler =====
  async function HandleRegister(value: RegisterType) {
  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signup", {
      method: "POST",
      body: JSON.stringify(value),
      headers: { "Content-Type": "application/json" },
    })

    const data = await res.json() // استعملها مرة واحدة

    if(res.ok){
      toast.success("Registered successfully 🎉")
      Route.push('/login')
    } else {
      toast.error(data.message || "Registration failed")
    }
  } catch (err) {
    console.log(err)
    toast.error("Something went wrong")
  }
}
  return (
   <div className='w-3/4 mx-auto'>
     <Form {...Registerform}>
      <form onSubmit={Registerform.handleSubmit(HandleRegister)} className="space-y-6">

        <FormField
          control={Registerform.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input type='text' {...field} />
              </FormControl>
              <FormMessage/>
            </FormItem>
          )}
        />

        <FormField
          control={Registerform.control}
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
          control={Registerform.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type='password' {...field} />
              </FormControl>
              <FormMessage/>
            </FormItem>
          )}
        />

        <FormField
          control={Registerform.control}
          name="rePassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Confirm Password</FormLabel>
              <FormControl>
                <Input type='password' {...field} />
              </FormControl>
              <FormMessage/>
            </FormItem>
          )}
        />

        <FormField
          control={Registerform.control}
        name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone</FormLabel>
              <FormControl>
                <Input type='tel' {...field} />
              </FormControl>
              <FormMessage/>
            </FormItem>
          )}
        />

          <Button className='cursor-pointer bg-green-800 w-full' type="submit">register</Button>
      </form>
    </Form>
   </div>
  )
}