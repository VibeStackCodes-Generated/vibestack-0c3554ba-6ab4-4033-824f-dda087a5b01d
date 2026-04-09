import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, ListFilter } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Category } from '@/hooks/useTodos';

type FilterStatus = 'all' | 'active' | 'completed';

interface FilterBarProps {
  search: string;
  onSearchChange: (v: string) => void;
  status: FilterStatus;
  onStatusChange: (v: FilterStatus) => void;
  category: Category | 'all';
  onCategoryChange: (v: Category | 'all') => void;
}

const statusOptions: { value: FilterStatus; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Done' },
];

const categoryOptions: { value: Category | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'personal', label: '🏠 Personal' },
  { value: 'work', label: '💼 Work' },
  { value: 'shopping', label: '🛒 Shopping' },
  { value: 'health', label: '💪 Health' },
];

export function FilterBar({ search, onSearchChange, status, onStatusChange, category, onCategoryChange }: FilterBarProps) {
  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search tasks..."
          value={search}
          onChange={e => onSearchChange(e.target.value)}
          className="pl-10 h-11 bg-card"
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <ListFilter className="h-4 w-4 text-muted-foreground" />
        <div className="flex gap-1 bg-muted rounded-lg p-0.5">
          {statusOptions.map(opt => (
            <Button
              key={opt.value}
              size="sm"
              variant="ghost"
              className={cn(
                'h-7 text-xs rounded-md px-3',
                status === opt.value && 'bg-card shadow-sm text-foreground font-medium'
              )}
              onClick={() => onStatusChange(opt.value)}
            >
              {opt.label}
            </Button>
          ))}
        </div>
        <div className="h-4 w-px bg-border hidden sm:block" />
        <div className="flex gap-1 flex-wrap">
          {categoryOptions.map(opt => (
            <Button
              key={opt.value}
              size="sm"
              variant="ghost"
              className={cn(
                'h-7 text-xs rounded-md px-2.5',
                category === opt.value && 'bg-primary/10 text-primary font-medium'
              )}
              onClick={() => onCategoryChange(opt.value)}
            >
              {opt.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
