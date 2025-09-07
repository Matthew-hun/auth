// actions/google-login.ts
"use server";

import { signIn } from "@/auth";
import { AuthError } from "next-auth";

export async function googleAuthenticate() {
    try {
        await signIn('google', {
            redirectTo: "/"
        });
    } catch (error) {
        if (error instanceof AuthError) {
            return { error: "Google login failed" };
        }
        throw error;
    }
}