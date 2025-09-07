import * as z from "zod";
export const RegisterSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  name: z
    .string()
    .min(1, "Name is required")
    .max(32, "Name must be less than 32 characters"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(32, "Password must be less than 32 characters"),
  passwordConfirmation: z.string().min(1, "Please confirm your password"),
});

export const LoginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  password: z
    .string()
    .min(1, "Please enter valid password")
})