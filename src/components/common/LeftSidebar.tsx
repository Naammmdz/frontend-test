import { TaskList } from '@/components/tasks/TaskList';
import { Button } from '@/components/ui/button';
import { useUIActions } from '@/store/useUIStore';
import { PanelLeftClose } from 'lucide-react';

export function LeftSidebar() {
  const { closeSidebars } = useUIActions();

  return (
    <aside className="w-80 bg-gray-50 border-r p-4 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Tasks</h2>
        <Button variant="ghost" size="icon" onClick={closeSidebars}>
          <PanelLeftClose className="h-5 w-5" />
        </Button>
      </div>
      <div className="flex-1 overflow-y-auto">
        <TaskList />
      </div>
    </aside>
  );
}
