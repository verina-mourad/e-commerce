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
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@src/components/ui/input-otp"
// ===== Zod schema =====
export default function resetcode() {
    const [btn, setbtn] = useState<Boolean>(true)
  const Route =useRouter()
const SchemaForget = z.object({
  resetCode: z.string().nonempty('Invalid code'),

})

type ForgetType = z.infer<typeof SchemaForget>

// ===== Forget component =====

  const Forgetform = useForm<ForgetType>({
    defaultValues: {
      resetCode: "",
    },
    resolver: zodResolver(SchemaForget)
  })

  // ===== Submit handler =====
  async function HandleForget(value:ForgetType) {
    setbtn(false)
      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/verifyResetCode`, {
        method: "POST",
        body: JSON.stringify(value), // Convert JS object → JSON string
        headers: { "Content-Type": "application/json" },
      })
      console.log(res);
      
      const data = await res.json() // Convert response JSON string → JS object
      console.log(data)
          setbtn(true)


      if (data.status=='Success') {
        toast.success("Registered successfully 🎉",{position:'top-center'})
        Route.push('/Newpassword')
      } else {
        toast.error(data.status || "Registration failed",{position:'top-center'})
      }
    } 

  return (
   <div className='w-3/4 mx-auto'>
     <Form {...Forgetform}>
      <form onSubmit={Forgetform.handleSubmit(HandleForget)} className="space-y-6">
        <FormField
          control={Forgetform.control}
          name="resetCode"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <InputOTP maxLength={6} {...field}>
                <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                </InputOTPGroup>
                <InputOTPGroup>
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                </InputOTPGroup>
                </InputOTP>            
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