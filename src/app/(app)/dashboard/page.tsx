import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { InsulinRecordList } from '@/components/records/InsulinRecordList'
import { InsulinRecord } from '@/types/database'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: records } = await supabase
    .from('insulin_records')
    .select('*')
    .eq('user_id', user!.id)
    .order('recorded_at', { ascending: false })
    .limit(50)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-900">Registros de insulina</h1>
        <Link
          href="/records/new"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
        >
          Novo registro
        </Link>
      </div>
      <InsulinRecordList records={(records ?? []) as InsulinRecord[]} />
    </div>
  )
}
