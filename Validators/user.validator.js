import  * as z from 'zod'

export const registerUserSchemaValidator = z.object({
    username: z.string().min(3, "Username should have a minimum of 3 characters").max(30, "Username should have a maximum of 30 characters"),
    email:z.string().email("Invalid Email address"),
    firstName: z.string().min(1, "First name is required").max(20, "First name should not be ,ore than 20 characters "),
    lastName: z.string().max(20, "Last name should not be more than 20 characters").optional(),
    password: z.string().min(6, "Password should have a minimum of 6 characters").max(100, "Password should have a maximum of 100 characters")
})