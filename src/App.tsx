import { useTodos } from './hooks/useTodos';
import { TodoInput } from './components/TodoInput';
import { TodoItem } from './components/TodoItem';
import { TodoFilters } from './components/TodoFilters';

export default function App() {
  const {
    todos,
    totalCount,
    activeCount,
    completedCount,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    toggleAll,
  } = useTodos();

  const allCompleted = totalCount > 0 && activeCount === 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 flex flex-col items-center pt-16 pb-32 px-4">
      <h1 className="text-5xl font-bold tracking-tight text-violet-600 dark:text-violet-400 mb-10 select-none">
        todos
      </h1>

      <div className="w-full max-w-lg">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl shadow-gray-200/60 dark:shadow-black/40 overflow-hidden">
          <TodoInput
            onAdd={addTodo}
            hasItems={totalCount > 0}
            allCompleted={allCompleted}
            onToggleAll={toggleAll}
          />

          {todos.length > 0 && (
            <ul>
              {todos.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onEdit={editTodo}
                />
              ))}
            </ul>
          )}

          {totalCount === 0 && (
            <div className="py-12 text-center text-gray-400 dark:text-gray-500 text-sm">
              No todos yet — type something above!
            </div>
          )}

          {filter !== 'all' && todos.length === 0 && totalCount > 0 && (
            <div className="py-8 text-center text-gray-400 dark:text-gray-500 text-sm">
              No {filter} todos
            </div>
          )}

          {totalCount > 0 && (
            <TodoFilters
              filter={filter}
              activeCount={activeCount}
              completedCount={completedCount}
              onFilter={setFilter}
              onClearCompleted={clearCompleted}
            />
          )}
        </div>

        <p className="text-center text-xs text-gray-400 dark:text-gray-600 mt-6">
          Double-click to edit · Enter to confirm · Esc to cancel
        </p>
      </div>
    </div>
  );
}
