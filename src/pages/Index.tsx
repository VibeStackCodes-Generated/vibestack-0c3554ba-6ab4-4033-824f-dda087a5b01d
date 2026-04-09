import { useState, useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Sparkles, Trash2 } from 'lucide-react';
import { useTodos } from '@/hooks/useTodos';
import { AddTodoDialog } from '@/components/AddTodoDialog';
import { TodoItem } from '@/components/TodoItem';
import { StatsBar } from '@/components/StatsBar';
import { FilterBar } from '@/components/FilterBar';
import type { Category } from '@/hooks/useTodos';

type FilterStatus = 'all' | 'active' | 'completed';

export default function Index() {
  const { todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted } = useTodos();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<FilterStatus>('all');
  const [category, setCategory] = useState<Category | 'all'>('all');

  const filteredTodos = useMemo(() => {
    return todos.filter(t => {
      if (search && !t.text.toLowerCase().includes(search.toLowerCase())) return false;
      if (status === 'active' && t.completed) return false;
      if (status === 'completed' && !t.completed) return false;
      if (category !== 'all' && t.category !== category) return false;
      return true;
    });
  }, [todos, search, status, category]);

  const completedCount = todos.filter(t => t.completed).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header gradient */}
      <div className="bg-gradient-to-br from-primary/8 via-accent/5 to-transparent">
        <div className="max-w-2xl mx-auto px-4 pt-10 pb-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/25">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground">TaskFlow</h1>
                <p className="text-sm text-muted-foreground">Stay organized, stay focused</p>
              </div>
            </div>
            <AddTodoDialog onAdd={addTodo} />
          </div>
          <StatsBar todos={todos} />
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-2xl mx-auto px-4 -mt-2 pb-16">
        <div className="space-y-4">
          <FilterBar
            search={search}
            onSearchChange={setSearch}
            status={status}
            onStatusChange={setStatus}
            category={category}
            onCategoryChange={setCategory}
          />

          <div className="space-y-2">
            <AnimatePresence mode="popLayout">
              {filteredTodos.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onEdit={editTodo}
                />
              ))}
            </AnimatePresence>

            {filteredTodos.length === 0 && (
              <div className="text-center py-16">
                <div className="text-5xl mb-3">🎯</div>
                <p className="text-muted-foreground font-medium">No tasks found</p>
                <p className="text-sm text-muted-foreground/70 mt-1">
                  {search || status !== 'all' || category !== 'all'
                    ? 'Try adjusting your filters'
                    : 'Add your first task to get started'}
                </p>
              </div>
            )}
          </div>

          {completedCount > 0 && (
            <div className="flex justify-center pt-4">
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-destructive gap-2"
                onClick={clearCompleted}
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear {completedCount} completed task{completedCount !== 1 ? 's' : ''}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
