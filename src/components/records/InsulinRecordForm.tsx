'use client'

import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { insulinRecordSchema, InsulinRecordInput } from '@/lib/validations/insulin-record'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'

const INSULIN_TYPES = [
  'Ação Rápida',
  'Ação Curta',
  'Ação Intermediária',
  'Ação Longa',
  'Ação Ultra-Longa',
]

function defaultDateTime() {
  const now = new Date()
  now.setSeconds(0, 0)
  return now.toISOString().slice(0, 16)
}

export function InsulinRecordForm() {
  const router = useRouter()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<InsulinRecordInput>({
    resolver: zodResolver(insulinRecordSchema),
    defaultValues: { recorded_at: defaultDateTime() },
  })

  async function onSubmit(values: InsulinRecordInput) {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      router.push('/login')
      return
    }

    const { error } = await supabase.from('insulin_records').insert({
      user_id: user.id,
      dose: values.dose,
      insulin_type: values.insulin_type,
      recorded_at: new Date(values.recorded_at).toISOString(),
      notes: values.notes || null,
    })

    if (error) {
      setError('root', { message: 'Erro ao salvar registro. Tente novamente.' })
      return
    }

    router.push('/dashboard')
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <Label htmlFor="dose">Dose (UI)</Label>
        <Input
          id="dose"
          type="number"
          step="0.5"
          min="0"
          placeholder="Ex: 10"
          error={errors.dose?.message}
          {...register('dose', { valueAsNumber: true })}
        />
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="insulin_type">Tipo de insulina</Label>
        <select
          id="insulin_type"
          className={`rounded-lg border px-3 py-2 text-sm text-gray-900 outline-none transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500 ${errors.insulin_type ? 'border-red-400' : 'border-gray-300'}`}
          defaultValue=""
          {...register('insulin_type')}
        >
          <option value="" disabled>Selecione...</option>
          {INSULIN_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        {errors.insulin_type && (
          <p className="text-xs text-red-500">{errors.insulin_type.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="recorded_at">Data e hora</Label>
        <Input
          id="recorded_at"
          type="datetime-local"
          error={errors.recorded_at?.message}
          {...register('recorded_at')}
        />
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="notes">Observações (opcional)</Label>
        <textarea
          id="notes"
          rows={3}
          placeholder="Ex: aplicado no abdômen"
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
          {...register('notes')}
        />
      </div>

      {errors.root && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
          {errors.root.message}
        </p>
      )}

      <div className="flex gap-3 mt-2">
        <Button
          type="button"
          variant="secondary"
          className="flex-1"
          onClick={() => router.back()}
        >
          Cancelar
        </Button>
        <Button type="submit" loading={isSubmitting} className="flex-1">
          Salvar
        </Button>
      </div>
    </form>
  )
}
