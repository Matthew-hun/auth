"use client";
import { googleAuthenticate } from "@/actions/google-login";
import { useActionState } from "react";
import { BsGoogle } from "react-icons/bs"
import { Button } from "@/components/ui/button";

const GoogleLogin = () => {
    const [errorMsgGoogle, dispatchGoogle] = useActionState(googleAuthenticate, undefined);
    
    return (
        <form action={dispatchGoogle} className="flex mt-4">
            <Button 
                type="submit" 
                variant={"outline"} 
                className="flex flex-row items-center gap-3 w-full"
            >
                <BsGoogle /> Google Sign In
            </Button>
        </form>
    )
}

export default GoogleLogin;