import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { Doc, Id } from '../../../convex/_generated/dataModel';
import { motion } from 'framer-motion';

interface TaskCardProps {
  task: Doc<'tasks'>;
}

const priorityColors = {
  low: 'bg-green-100 text-green-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-red-100 text-red-800',
};

export function TaskCard({ task }: TaskCardProps) {
  const updateTaskStatus = useMutation(api.tasks.updateTaskStatus);

  return (
    <motion.div layout>
      <Card className="shadow-none border hover:bg-gray-50">
        <CardContent className="p-3 flex items-start space-x-3">
          <Checkbox
            id={task._id}
            className="mt-1"
            checked={task.status === 'done'}
            onCheckedChange={(checked) =>
              updateTaskStatus({
                id: task._id,
                status: checked ? 'done' : 'todo',
              })
            }
          />
          <div className="space-y-1">
            <label
              htmlFor={task._id}
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              {task.title}
            </label>
            <div className="flex items-center space-x-2">
              {task.priority && (
                <Badge variant="outline" className={priorityColors[task.priority]}>
                  {task.priority}
                </Badge>
              )}
              {task.tags?.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
