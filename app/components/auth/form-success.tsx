import React, { FC } from 'react'
import { Check } from "lucide-react";

interface FormSuccessProps {
    message?: string;
}

const FormSuccess: FC<FormSuccessProps> = ({ message }) => {
    if (!message) return null;
    return (
        <div className='flex items-center p-2 rounded-lg text-emerald-500 bg-emerald-500/30'>
            <Check className='w-4 h-4' />
            <p>{message}</p>
        </div>
    )
}

export default FormSuccess
