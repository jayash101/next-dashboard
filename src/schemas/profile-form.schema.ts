import { z } from "zod";

export const profileFormSchema = z.object({
  firstName: z
    .string()
    .min(3, { message: "First name must be at least minimum 3 characters" })
    .max(20, { message: "First name must not exceed 20 characters" }),

  lastName: z
    .string()
    .min(3, { message: "First name must be at least minimum 3 characters" })
    .max(20, { message: "First name must not exceed 20 characters" }),

  email: z.email({ message: "Invalid email address" }),

  phone: z
    .string()
    .min(10, { message: "Phone number must be 10 digits" })
    .max(10, { message: "Phone number must be 10 digits" })
    .regex(/(^\d*\.?\d*[0-9]+\d*$)|(^[0-9]+\d*\.\d*$)/, { message: "Invalid phone number" }),

  permanentAddress: z
    .string()
    .min(1, { message: "Permanent address is required" }),

  temporaryAddress: z
    .string()
    .min(1, { message: "Permanent address is required" }),
});
