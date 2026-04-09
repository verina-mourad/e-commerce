'use client'

import React, { useState } from 'react'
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
export default function Newpassword() {
  const [btn, setbtn] = useState<Boolean>(true)
  const Route =useRouter()
const Schemanewpassword = z.object({
  email: z.email().nonempty('Invalid email'),
  newpassword: z.string().regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/,
    'Password must have uppercase, lowercase, number, and special character'
  ),
})

type newpasswordType = z.infer<typeof Schemanewpassword>

// ===== newpassword component =====

  const newpasswordform = useForm<newpasswordType>({
    defaultValues: {
      email: "",
      newpassword: "",
    },
    resolver: zodResolver(Schemanewpassword)
  })

  // ===== Submit handler =====
  async function Handlenewpassword(value:newpasswordType) {
    setbtn(false)
      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/resetPassword`, {
        method: "POST",
        body: JSON.stringify(value), // Convert JS object → JSON string
        headers: { "Content-Type": "application/json" },
      })
      console.log(res);
      
      const data = await res.json() // Convert response JSON string → JS object
      console.log(data)
      setbtn(true)

      if (data.message) {
        toast.success("Registered successfully 🎉")
        Route.push('/login')
      } else {
        toast.error(data.message || "Registration failed",{position:'top-center'})
      }
    } 

  return (
   <div className='w-3/4 mx-auto'>
     <Form {...newpasswordform}>
      <form onSubmit={newpasswordform.handleSubmit(Handlenewpassword)} className="space-y-6">
        <FormField
          control={newpasswordform.control}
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
          control={newpasswordform.control}
          name="newpassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>New password</FormLabel>
              <FormControl>
                <Input type='password' {...field} />
              </FormControl>
              <FormMessage/>
            </FormItem>
          )}
        />
        {btn==true?<Button className='w-full mt-3 cursor-pointer' >Reset password</Button>:<Button className='w-full mt-3 cursor-pointer' >loading</Button>}
      </form>
    </Form>
   </div>
  )
}