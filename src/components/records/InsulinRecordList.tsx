import { InsulinRecord } from '@/types/database'

function formatDate(iso: string) {
  return new Date(iso).toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

interface Props {
  records: InsulinRecord[]
}

export function InsulinRecordList({ records }: Props) {
  if (records.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-gray-200 py-12 text-center">
        <p className="text-gray-400 text-sm">Nenhum registro ainda.</p>
        <p className="text-gray-400 text-xs mt-1">
          Clique em &quot;Novo registro&quot; para começar.
        </p>
      </div>
    )
  }

  return (
    <ul className="flex flex-col gap-3">
      {records.map((record) => (
        <li
          key={record.id}
          className="bg-white rounded-xl border border-gray-100 px-4 py-3 shadow-sm"
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="font-semibold text-gray-900">
                {record.dose} UI
              </span>
              <span className="ml-2 text-sm text-gray-500">
                {record.insulin_type}
              </span>
            </div>
            <span className="text-xs text-gray-400 shrink-0">
              {formatDate(record.recorded_at)}
            </span>
          </div>
          {record.notes && (
            <p className="mt-1 text-sm text-gray-500 truncate">{record.notes}</p>
          )}
        </li>
      ))}
    </ul>
  )
}
