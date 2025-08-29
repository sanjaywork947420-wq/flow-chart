import React from "react"

"use client"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"

import styles from "./Form.module.css"
import FallingWord from "./FallingWord"

const formSchema = z.object({
  username: z.string().min(2).max(10),
  password: z.string().min(6),
})

export default function Form1() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    alert("succesfully logged into the system");
    
  }

  return (
    <div className={styles.pageBackground}>
      <div className={styles.circlePrimary}></div>
      <div className={styles.circleSecondary}></div>
      <div className={styles.backgroundRect}></div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className={`${styles.formContainer} space-y-8`}
        >
          <FallingWord text="Login" />

          <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Username</FormLabel>
                <FormControl>
                  <Input
                    className="bg-gray-300"
                    placeholder="Enter username"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    className="bg-gray-300"
                    placeholder="Enter password"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            className="bg-amber-400 m-auto relative hover:bg-amber-500 hover:cursor-pointer"
            type="submit" 
          > 
            Submit
          </Button>
        </form>
      </Form>
    </div>
  )
}
