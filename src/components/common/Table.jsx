import EmptyState from '@/components/common/EmptyState'
import LoadingState from '@/components/common/LoadingState'
import { cn } from '@/utils/cn'

export default function Table({
  columns = [],
  data = [],
  loading = false,
  emptyMessage = 'No records found.',
  rowKey = (row, index) => row.id || index,
  onRowClick,
  className,
  dense = false,
}) {
  if (loading) return <LoadingState label="Loading records" />
  if (!data.length) return <EmptyState title="Nothing to show" description={emptyMessage} />

  return (
    <div className={cn('w-full overflow-x-auto', className)}>
      <table className="w-full min-w-[640px] border-collapse text-left">
        <thead>
          <tr className="border-b border-charcoal/10 bg-ivory/60">
            {columns.map((column) => (
              <th
                key={column.key || column.accessor || column.header}
                scope="col"
                className={cn(
                  'whitespace-nowrap px-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-charcoal/45',
                  dense ? 'py-3' : 'py-4',
                  column.headerClassName,
                )}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr
              key={rowKey(row, rowIndex)}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              onKeyDown={
                onRowClick
                  ? (event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        onRowClick(row)
                      }
                    }
                  : undefined
              }
              tabIndex={onRowClick ? 0 : undefined}
              role={onRowClick ? 'button' : undefined}
              className={cn(
                'border-b border-charcoal/5 transition-colors last:border-b-0',
                onRowClick && 'cursor-pointer hover:bg-ivory/70',
              )}
            >
              {columns.map((column) => (
                <td
                  key={column.key || column.accessor || column.header}
                  className={cn(
                    'whitespace-nowrap px-5 text-sm text-charcoal/70',
                    dense ? 'py-3' : 'py-4',
                    column.className,
                  )}
                >
                  {column.render ? column.render(row) : row[column.accessor]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
