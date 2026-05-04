import type { FilterType } from '../types/todo';

interface Props {
  filter: FilterType;
  activeCount: number;
  completedCount: number;
  onFilter: (f: FilterType) => void;
  onClearCompleted: () => void;
}

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

export function TodoFilters({ filter, activeCount, completedCount, onFilter, onClearCompleted }: Props) {
  return (
    <div className="flex items-center justify-between px-4 py-2.5 text-sm text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700">
      <span className="min-w-[6rem]">
        {activeCount} item{activeCount !== 1 ? 's' : ''} left
      </span>

      <div className="flex gap-1">
        {FILTERS.map(f => (
          <button
            key={f.value}
            onClick={() => onFilter(f.value)}
            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              filter === f.value
                ? 'bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300'
                : 'hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {completedCount > 0 ? (
        <button
          onClick={onClearCompleted}
          className="min-w-[6rem] text-right hover:text-red-500 dark:hover:text-red-400 transition-colors cursor-pointer text-xs"
        >
          Clear completed
        </button>
      ) : (
        <span className="min-w-[6rem]" />
      )}
    </div>
  );
}
