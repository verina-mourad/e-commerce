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
import Link from 'next/link'

// ===== Zod schema =====
export default function Forget() {
  const Route =useRouter()
const SchemaForget = z.object({
  email: z.email().nonempty('Invalid email'),
})

type ForgetType = z.infer<typeof SchemaForget>

// ===== Forget component =====

  const Forgetform = useForm<ForgetType>({
    defaultValues: {
      email: "",
    },
    resolver: zodResolver(SchemaForget)
  })

  // ===== Submit handler =====
  async function HandleForget(value:ForgetType) {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/forgotPasswords`, {
        method: "POST",
        body: JSON.stringify(value), // Convert JS object → JSON string
        headers: { "Content-Type": "application/json" },
      })
      console.log(res);
      
      const data = await res.json() // Convert response JSON string → JS object
      console.log(data)

      if (data.message) {
        toast.success("Registered successfully 🎉")
        Route.push('/resetcode')
      } else {
        toast.error(data.message || "Registration failed")
      }
    } 

  return (
   <div className='w-3/4 mx-auto'>
     <Form {...Forgetform}>
      <form onSubmit={Forgetform.handleSubmit(HandleForget)} className="space-y-6">
        <FormField
          control={Forgetform.control}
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
        <Button className='w-full mt-3 cursor-pointer' >Reset password</Button>
      </form>
    </Form>
   </div>
  )
}