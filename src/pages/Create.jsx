import React from 'react'
import {
  Card,
  Input,
  Checkbox,
  Button,
  Typography,
} from "@material-tailwind/react";
import { useForm } from "react-hook-form"
import instance from '../axios';
import { useMutation } from '@tanstack/react-query';
import { Alert } from "@material-tailwind/react";
import { useNavigate } from 'react-router-dom';


  



const Create = () => {

    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  async function handleCreate(product) {
    await instance.post("/Schema", product)
  }

  let nav = useNavigate()

  const mutation = useMutation({
    mutationFn: handleCreate,
    onSuccess: () => {
        nav("/")
        toast.success("Email Deleted", {
            position: "bottom-center",
            theme: "dark",
             
        })
       
    }
  })

  const onSubmit = (data) => {
    mutation.mutate(data)
  }

  return (
    <div>
        <Card color="transparent" shadow={false} className='ml-[20px] my-[20px] mr-[20px]  px-[10px]' >
      <Typography variant="h4" color="blue-gray">
        Create
      </Typography>
      <Typography color="gray" className="mt-1 font-normal">
        Nice to meet you! Enter your details to Create.
      </Typography>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 mb-2 w-80 max-w-screen-lg sm:w-96">
        <div className="mb-1 flex flex-col gap-6">
          <Typography variant="h6" color="blue-gray" className="-mb-3">
            Your Name
          </Typography>
          <Input
          {...register("name")}
            size="lg"
            placeholder="Name"
            className=" !border-t-blue-gray-200 focus:!border-t-gray-900"
            labelProps={{
              className: "before:content-none after:content-none",
            }}
          />
          <Typography variant="h6" color="blue-gray" className="-mb-3">
            Your Email
          </Typography>
          <Input
          {...register("email")}
            size="lg"
            placeholder="name@mail.com"
            className=" !border-t-blue-gray-200 focus:!border-t-gray-900"
            labelProps={{
              className: "before:content-none after:content-none",
            }}
          />
          <Typography variant="h6" color="blue-gray" className="-mb-3">
            Password
          </Typography>
          <Input
          {...register("pass")}
            type="password"
            size="lg"
            placeholder="********"
            className=" !border-t-blue-gray-200 focus:!border-t-gray-900"
            labelProps={{
              className: "before:content-none after:content-none",
            }}
          />
        </div>
        <Checkbox
          label={
            <Typography
              variant="small"
              color="gray"
              className="flex items-center font-normal"
            >
              I agree the
              <a
                href="#"
                className="font-medium transition-colors hover:text-gray-900"
              >
                &nbsp;Terms and Conditions
              </a>
            </Typography>
          }
          containerProps={{ className: "-ml-2.5" }}
        />
        <Button type='submit' className="mt-6" fullWidth>
          create
        </Button>
        <Typography color="gray" className="mt-4 text-center font-normal">
          Already have an account?{" "}
          <a href="#" className="font-medium text-gray-900">
            Sign In
          </a>
        </Typography>
      </form>
    </Card>
    </div>
  )
}

export default Create