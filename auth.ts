import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/prisma/prisma";
import authConfig from "./auth.config";
import { generateUniqueFriendCode } from "./app/GameHandler/FriendCodeGenerator";

export const {auth, handlers: {GET, POST}, signIn, signOut} = NextAuth({
    adapter: PrismaAdapter(prisma),
    session: { strategy: "jwt" },
    ...authConfig
})