import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { TaskCard } from './TaskCard';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { ChevronDown } from 'lucide-react';
import { useMemo } from 'react';

export function TaskList() {
  const tasks = useQuery(api.tasks.getAllTasks);

  const groupedTasks = useMemo(() => {
    if (!tasks) return {};
    return tasks.reduce((acc, task) => {
      const status = task.status || 'todo';
      if (!acc[status]) {
        acc[status] = [];
      }
      acc[status].push(task);
      return acc;
    }, {} as Record<string, typeof tasks>);
  }, [tasks]);

  return (
    <div className="space-y-4">
      {(['todo', 'inProgress', 'done'] as const).map((status) => (
        <Collapsible key={status} defaultOpen={status !== 'done'}>
          <CollapsibleTrigger className="flex justify-between items-center w-full">
            <h4 className="text-sm font-semibold capitalize">{status}</h4>
            <ChevronDown className="h-4 w-4" />
          </CollapsibleTrigger>
          <CollapsibleContent className="py-2 space-y-2">
            {groupedTasks[status]?.map((task) => (
              <TaskCard key={task._id} task={task} />
            ))}
          </CollapsibleContent>
        </Collapsible>
      ))}
    </div>
  );
}
