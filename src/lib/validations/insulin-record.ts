import { z } from 'zod'

export const insulinRecordSchema = z.object({
  dose: z
    .number({ error: 'Informe uma dose válida' })
    .positive('A dose deve ser positiva')
    .max(200, 'Dose parece muito alta — verifique o valor'),
  insulin_type: z.string().min(1, 'Selecione o tipo de insulina'),
  recorded_at: z.string().min(1, 'Informe a data e hora'),
  notes: z.string().optional(),
})

export type InsulinRecordInput = z.infer<typeof insulinRecordSchema>
