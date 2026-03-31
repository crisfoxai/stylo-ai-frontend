import { z } from "zod";

export const waitlistSchema = z.object({
  email: z
    .string()
    .email("Introduce un email válido")
    .min(5, "El email es muy corto")
    .max(254, "El email es muy largo"),
});

export type WaitlistFormData = z.infer<typeof waitlistSchema>;

export const loginSchema = z.object({
  email: z.string().email("Introduce un email válido"),
  password: z.string().min(1, "La contraseña es requerida"),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  email: z.string().email("Introduce un email válido"),
  password: z
    .string()
    .min(8, "Mínimo 8 caracteres")
    .regex(/[A-Z]/, "Debe contener al menos una mayúscula")
    .regex(/[0-9]/, "Debe contener al menos un número"),
  firstName: z.string().min(1, "El nombre es requerido").max(50),
  lastName: z.string().min(1, "El apellido es requerido").max(50),
});

export type RegisterFormData = z.infer<typeof registerSchema>;
