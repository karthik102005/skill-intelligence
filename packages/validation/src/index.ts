import { z } from 'zod';

export const EmailSchema = z.string().trim().email('Please enter a valid official email address');

export const PasswordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .max(128, 'Password must be at most 128 characters');

export const LoginSchema = z.object({
  email: EmailSchema,
  password: z.string().min(1, 'Password is required'),
});

export const RegisterSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name must be at least 2 characters').max(150),
  email: EmailSchema,
  password: PasswordSchema,
  department: z.string().trim().max(150).optional(),
  designation: z.string().trim().max(150).optional(),
  jobRole: z.string().trim().max(150).optional(),
});

export const UpdateProfileSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required').max(150),
  department: z.string().trim().max(150).optional(),
  designation: z.string().trim().max(150).optional(),
  jobRole: z.string().trim().max(150).optional(),
  workDomain: z.string().trim().max(150).optional(),
  education: z.string().trim().max(150).optional(),
  yearsExperience: z.number().int().min(0).max(60).nullable().optional(),
  selfDeclaredSkills: z.array(z.string().trim().max(80)).max(30),
  previousTraining: z.string().trim().max(1000).optional(),
  learningGoal: z.string().trim().max(1000).optional(),
});
