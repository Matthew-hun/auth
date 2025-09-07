"use server";
import * as z from "zod";
import { prisma } from "@/prisma/prisma";
import { RegisterSchema } from "@/schemas";
import { hash } from "bcryptjs";

export const registerAction = async (data: z.infer<typeof RegisterSchema>) => {
  try {
    const validatedData = RegisterSchema.parse(data);
    if (!validatedData) {
      return { error: "Invalid data" };
    }

    const { email, name, password, passwordConfirmation } = validatedData;

    if (password !== passwordConfirmation) {
      return { error: "Passwords do not match" };
    }

    const hashedPassword = await hash(password, 12);
    const userExists = await prisma.user.findFirst({
      where: { email },
    });

    if (userExists) {
      return { error: "User already exists" };
    }

    const lowerCaseEmail = email.toLowerCase();
    const user = await prisma.user.create({
      data: {
        email: lowerCaseEmail,
        name,
        password: hashedPassword,
      },
    });

    return { success: "User created successfully", user };
  } catch (error) {
    console.error("Registration error:", error);
    return { error: "An error occurred during registration" };
  }
};
