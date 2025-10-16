import React from 'react'
import instance from '../axios'
import {  useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  Card,
  CardBody,
  CardFooter,
  Typography,
  Button,
} from "@material-tailwind/react";
import { toast } from 'react-toastify';

const Products = () => {
    const queryClient = useQueryClient()

   async function handleGet (){
    const response = await instance.get("/Schema")
    return response.data
   }

   async function handleDelete(id) {
    await instance.delete(`/Schema/${id}`)
   }  
   
   const {isLoading, error, data} = useQuery({
    queryKey: ["getProducts"],
    queryFn: handleGet
   })
   

   const mutation = useMutation({
    mutationFn: handleDelete,
    onSuccess: () => {
        // alert("produvtnmwjs")
        queryClient.invalidateQueries(["getProducts"])
        toast.success("Email Deleted", {
            position: "bottom-center"
        })
    }
   })

  return (
    <div  className='ml-[10px]'>
      {
      data?.map((product) => (
        <Card className="mt-6 w-96 border-[1px] border-gray-700 pr-[5px]!important">
      <CardBody>
        <Typography variant="h5" color="blue-gray" className="mb-2">
        Name:{product.name}
        </Typography>
        <Typography>
        <b>Email:</b>{product.email}
        </Typography>
        <Typography>
        <b>Password:</b>{product.pass}
        </Typography>
      </CardBody>
      <CardFooter className="pt-0">
        <Button onClick={() => {mutation.mutate(product.id)}}>Delete</Button>
      </CardFooter>
    </Card>
      ))
      }
    </div>
  )
}

export default Products