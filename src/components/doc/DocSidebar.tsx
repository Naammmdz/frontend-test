import { useQuery, useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { Id } from '../../../convex/_generated/dataModel';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

interface DocSidebarProps {
  docId: Id<'docs'>;
}

export function DocSidebar({ docId }: DocSidebarProps) {
  const tasks = useQuery(api.tasks.getTasksByDoc, { docId });
  const createTask = useMutation(api.tasks.createTask);
  const updateTaskStatus = useMutation(api.tasks.updateTaskStatus);

  const handleAddTask = () => {
    createTask({
      title: 'New task for this doc',
      status: 'todo',
      docId,
    });
  };

  return (
    <aside className="w-64 bg-gray-50 border-l p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Linked Tasks</h3>
        <Button size="icon" variant="ghost" onClick={handleAddTask}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      <div className="space-y-2">
        {tasks?.map((task) => (
          <Card key={task._id} className="shadow-none border">
            <CardContent className="p-3 flex items-center space-x-2">
              <Checkbox
                id={task._id}
                checked={task.status === 'done'}
                onCheckedChange={(checked) =>
                  updateTaskStatus({
                    id: task._id,
                    status: checked ? 'done' : 'todo',
                  })
                }
              />
              <label htmlFor={task._id} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                {task.title}
              </label>
            </CardContent>
          </Card>
        ))}
      </div>
    </aside>
  );
}
