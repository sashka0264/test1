import { z } from 'zod';

export const step1Schema = z.object({
  phone: z
    .string()
    .min(1, 'Введите номер телефона')
    .refine(
      (val) => val.replace(/[^0-9]/g, '').length >= 10,
      'Введите корректный номер телефона'
    ),
  firstName: z.string().min(1, 'Введите имя').trim(),
  lastName: z.string().min(1, 'Введите фамилию').trim(),
  gender: z.string().min(1, 'Выберите пол'),
});

export const step2Schema = z.object({
  workplace: z.string().min(1, 'Выберите место работы'),
  address: z.string().min(1, 'Введите адрес проживания').trim(),
});

export const step3Schema = z.object({
  loanAmount: z.number().min(200).max(1000),
  loanTerm: z.number().min(10).max(30),
});

export type Step1Data = z.infer<typeof step1Schema>;
export type Step2Data = z.infer<typeof step2Schema>;
export type Step3Data = z.infer<typeof step3Schema>;
