import React, { FC } from 'react'
import { Ban } from "lucide-react";

interface FormErrorProps {
    message?: string;
}

const FormError: FC<FormErrorProps> = ({ message }) => {
    if (!message) return null;
    return (
        <div className='flex items-center p-2 rounded-lg text-red-500 bg-red-500/30'>
            <Ban className='w-4 h-4' />
            <p>{message}</p>
        </div>
    )
}
export default FormError
