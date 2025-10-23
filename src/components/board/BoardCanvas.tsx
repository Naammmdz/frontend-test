import React, { useState, useCallback, useMemo, useEffect } from 'react';
import ReactFlow, {
  Controls,
  Background,
  applyNodeChanges,
  applyEdgeChanges,
  Node,
  Edge,
  OnNodesChange,
  OnEdgesChange,
  MiniMap,
  NodeChange,
} from 'reactflow';
import 'reactflow/dist/style.css';
import CustomNode from './Node';
import { useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { useDebouncedCallback } from 'use-debounce';
import { Id } from '../../../convex/_generated/dataModel';

interface BoardCanvasProps {
  initialNodes: any[];
  initialEdges: any[];
}

const nodeTypes = {
  custom: CustomNode,
};

export function BoardCanvas({ initialNodes, initialEdges }: BoardCanvasProps) {
  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>(initialEdges);
  const updateNodePosition = useMutation(api.nodes.updateNodePosition);

  useEffect(() => {
    setNodes(initialNodes.map(n => ({ ...n, type: 'custom', data: { ...n } })));
    setEdges(initialEdges);
  }, [initialNodes, initialEdges]);

  const debouncedUpdatePosition = useDebouncedCallback((nodeId: Id<"nodes">, position: {x: number, y: number}) => {
    updateNodePosition({ id: nodeId, position });
  }, 300);

  const onNodesChange: OnNodesChange = useCallback(
    (changes: NodeChange[]) => {
      setNodes((nds) => applyNodeChanges(changes, nds));
      for (const change of changes) {
        if (change.type === 'position' && change.position) {
            const node = nodes.find(n => n.id === change.id);
            if (node) {
                debouncedUpdatePosition(node.id as Id<"nodes">, change.position);
            }
        }
      }
    },
    [nodes, debouncedUpdatePosition]
  );

  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    [setEdges]
  );

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
      >
        <Controls />
        <MiniMap style={{ borderRadius: '0.75rem' }} />
        <Background gap={12} size={1} />
      </ReactFlow>
    </div>
  );
}
