import { InsulinRecordForm } from '@/components/records/InsulinRecordForm'

export default function NewRecordPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-bold text-gray-900">Novo registro de insulina</h1>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <InsulinRecordForm />
      </div>
    </div>
  )
}
