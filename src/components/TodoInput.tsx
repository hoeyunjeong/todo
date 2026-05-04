import { useState, type KeyboardEvent } from 'react';

interface Props {
  onAdd: (text: string) => void;
  hasItems: boolean;
  allCompleted: boolean;
  onToggleAll: () => void;
}

export function TodoInput({ onAdd, hasItems, allCompleted, onToggleAll }: Props) {
  const [value, setValue] = useState('');

  function handleKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      onAdd(value);
      setValue('');
    }
  }

  return (
    <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
      {hasItems && (
        <button
          onClick={onToggleAll}
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors cursor-pointer ${
            allCompleted
              ? 'border-violet-500 bg-violet-500 text-white'
              : 'border-gray-300 dark:border-gray-600 hover:border-violet-400'
          }`}
          aria-label="Toggle all"
        >
          {allCompleted && (
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>
      )}
      <input
        type="text"
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={handleKey}
        placeholder="What needs to be done?"
        className="flex-1 bg-transparent outline-none text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 text-base"
        autoFocus
      />
    </div>
  );
}
