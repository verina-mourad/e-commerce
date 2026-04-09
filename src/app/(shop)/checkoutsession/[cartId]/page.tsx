'use client'
import React, { useState } from 'react'
import { Button } from '@src/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@src/components/ui/form';
import { Input } from '@src/components/ui/input';
import { checkoutPayment } from '@src/OrderAction/OrderAction';
import { useParams } from 'next/navigation'
import { useForm } from 'react-hook-form';
import * as z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const ShippingSchema = z.object({
  details: z.string().min(5, "Details must be at least 5 characters"),
  phone: z.string().regex(/^(\+2)?01[0125][0-9]{8}$/, "Invalid Egyptian phone number"),
  city: z.string().min(2, "City must be at least 2 characters")
})

type ShippingForm = z.infer<typeof ShippingSchema>

export default function Checkoutsession() {
  const { cartId }: { cartId: string } = useParams()
  const [loading, setLoading] = useState(false)

  const shippingAddress = useForm<ShippingForm>({
    resolver: zodResolver(ShippingSchema),
    defaultValues: {
      details: "",
      phone: "",
      city: ""
    }
  })

  async function Checkout(values: ShippingForm) {
    try {
      setLoading(true)
      console.log(values);
      const data = await checkoutPayment(cartId, values)
      // window.open(data.session.url, '_blank', "width=500,height=500")
      window.location.href = data.session.url
    } catch (err) {
      console.error(err)
      alert("Payment failed, try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='w-3/4 mx-auto'>
      <Form {...shippingAddress}>
        <form onSubmit={shippingAddress.handleSubmit(Checkout)} className="space-y-6">

          <FormField
            control={shippingAddress.control}
            name="details"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Details</FormLabel>
                <FormControl>
                  <Input type='text' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={shippingAddress.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone</FormLabel>
                <FormControl>
                  <Input type='tel' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={shippingAddress.control}
            name="city"
            render={({ field }) => (
              <FormItem>
                <FormLabel>City</FormLabel>
                <FormControl>
                  <Input type='text' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" disabled={loading}>
            {loading ? "Processing..." : "Payment"}
          </Button>
        </form>
      </Form>
    </div>
  )
}