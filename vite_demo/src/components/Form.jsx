import React from 'react'
import {useForm} from 'react-hook-form'

export default function Form()
{
    const {register,handleSubmit} = useForm()

    const login =(data) =>
    {
       console.log(data)
    }
    return (
        <div>
            <form onSubmit={{handleSubmit(login)}}>
                <input {...register('username')}/>
                <input {...register('Password')}/>
                <button>login</button>
            </form>
        </div>
    )
}