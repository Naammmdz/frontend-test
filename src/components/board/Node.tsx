import React, { useState } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { cn } from '@/lib/utils';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
  ContextMenuSeparator,
} from '@/components/ui/context-menu';
import { useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { useUIActions } from '@/store/useUIStore';
import { Id } from '../../../convex/_generated/dataModel';
import { Loader2, Zap, FileText, CheckSquare } from 'lucide-react';

const colorClasses = {
  blue: 'bg-blue-100 text-blue-800',
  purple: 'bg-purple-100 text-purple-800',
  green: 'bg-green-100 text-green-800',
  red: 'bg-red-100 text-red-800',
  yellow: 'bg-yellow-100 text-yellow-800',
};

type NodeData = {
  _id: Id<'nodes'>;
  label: string;
  color: keyof typeof colorClasses;
  type: string;
  docId?: Id<'docs'>;
  boardId: Id<'boards'>;
  position: { x: number; y: number };
};

function CustomNode({ data }: NodeProps<NodeData>) {
  const { openDocPanel } = useUIActions();
  const createDoc = useMutation(api.docs.createDoc);
  const updateNodeDoc = useMutation(api.nodes.updateNodeDoc);
  const createTask = useMutation(api.tasks.createTask);
  const createNode = useMutation(api.nodes.createNode);
  const createEdge = useMutation(api.edges.createEdge);

  const [isGenerating, setIsGenerating] = useState(false);

  const emoji = data.type === 'idea' ? '💡' : data.type === 'note' ? '📄' : data.type === 'task' ? '✅' : '✨';
  const color = colorClasses[data.color] || colorClasses.blue;

  const handleOpenDoc = async () => {
    if (data.docId) {
      openDocPanel(data.docId);
    } else {
      const newDocId = await createDoc({
        title: `Doc for ${data.label}`,
        content: `# ${data.label}\n\n`,
        nodeId: data._id,
      });
      await updateNodeDoc({ nodeId: data._id, docId: newDocId });
      openDocPanel(newDocId);
    }
  };

  const handleCreateTask = () => {
    createTask({
      title: `Task from: ${data.label}`,
      status: 'todo',
      nodeId: data._id,
    });
  };

  const handleGenerateIdeas = () => {
    setIsGenerating(true);
    setTimeout(async () => {
      const ideas = [
        { label: 'Related Idea 1', color: 'purple' },
        { label: 'Alternative Concept', color: 'green' },
      ];
      let sourceNodeId = data._id;
      for (const idea of ideas) {
        const newNodeId = await createNode({
          boardId: data.boardId,
          type: 'aiSuggestion',
          label: idea.label,
          position: { x: data.position.x + Math.random() * 200 - 100, y: data.position.y + 120 },
          color: idea.color as any,
        });
        await createEdge({
          boardId: data.boardId,
          source: sourceNodeId,
          target: newNodeId,
          animated: true,
        });
      }
      setIsGenerating(false);
    }, 1000);
  };

  return (
    <ContextMenu>
      <ContextMenuTrigger>
        <div className="p-4 rounded-2xl shadow-sm hover:shadow-md transition-shadow bg-white border border-gray-200 w-48">
          <Handle type="target" position={Position.Top} className="w-2 h-2 !bg-gray-400" />
          <div className="flex items-start space-x-2">
            <span className="text-xl mt-px">{emoji}</span>
            <h3 className="text-base font-semibold text-gray-800 flex-1">{data.label}</h3>
            {isGenerating && <Loader2 className="h-4 w-4 animate-spin text-gray-500" />}
          </div>
          <div className="mt-2">
            <span className={cn('px-2 py-1 text-xs font-medium rounded-full', color)}>
              {data.type}
            </span>
          </div>
          <Handle type="source" position={Position.Bottom} className="w-2 h-2 !bg-gray-400" />
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem onClick={handleOpenDoc}>
          <FileText className="mr-2 h-4 w-4" />
          Open Doc
        </ContextMenuItem>
        <ContextMenuItem onClick={handleCreateTask}>
          <CheckSquare className="mr-2 h-4 w-4" />
          Create Task from Node
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem onClick={handleGenerateIdeas} disabled={isGenerating}>
          <Zap className="mr-2 h-4 w-4" />
          {isGenerating ? 'Generating...' : 'Generate Related Idea (AI)'}
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

export default React.memo(CustomNode);
