import { z } from "zod";
import { budgetOptions, industryOptions, serviceOptions } from "./content";

const oneOf = (list: readonly string[], message: string) =>
  z.string().refine((value) => list.includes(value), { message });

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100, "That name is too long."),
  company: z.string().trim().max(120, "That is too long.").optional().or(z.literal("")),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address.")
    .max(160, "That email is too long."),
  phone: z
    .string()
    .trim()
    .max(30, "That number is too long.")
    .regex(/^[+\d\s().-]*$/, "Use digits, spaces, + ( ) - only.")
    .optional()
    .or(z.literal("")),
  industry: oneOf(industryOptions, "Please select your industry."),
  services: z.array(oneOf(serviceOptions, "Unknown service.")).min(1, "Select at least one service."),
  budget: oneOf(budgetOptions, "Please select a budget range."),
  description: z
    .string()
    .trim()
    .min(20, "Tell us a little more (at least 20 characters).")
    .max(3000, "Please keep it under 3000 characters."),
  /** Honeypot: real visitors never see or fill this field. */
  website: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
