import { CheckCircle2, Circle, Flame, TrendingUp } from 'lucide-react';
import type { Todo } from '@/hooks/useTodos';

interface StatsBarProps {
  todos: Todo[];
}

export function StatsBar({ todos }: StatsBarProps) {
  const total = todos.length;
  const completed = todos.filter(t => t.completed).length;
  const pending = total - completed;
  const highPriority = todos.filter(t => t.priority === 'high' && !t.completed).length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  const stats = [
    { label: 'Total', value: total, icon: Circle, color: 'text-primary' },
    { label: 'Done', value: completed, icon: CheckCircle2, color: 'text-emerald-600' },
    { label: 'Pending', value: pending, icon: TrendingUp, color: 'text-amber-600' },
    { label: 'Urgent', value: highPriority, icon: Flame, color: 'text-red-600' },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {stats.map(stat => (
          <div key={stat.label} className="flex items-center gap-3 rounded-xl border bg-card p-3.5">
            <div className={`${stat.color}`}>
              <stat.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xl font-bold leading-none">{stat.value}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Progress</span>
          <span>{percentage}% complete</span>
        </div>
        <div className="h-2 rounded-full bg-muted overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-500 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
}
