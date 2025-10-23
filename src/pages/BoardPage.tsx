import { BoardCanvas } from "@/components/board/BoardCanvas";
import { Toolbar } from "@/components/board/Toolbar";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { Id } from "../../../convex/_generated/dataModel";

export function BoardPage() {
  const boardId = "hardcoded-board-id" as Id<"boards">; // This will be dynamic later
  const nodes = useQuery(api.nodes.getNodes, { boardId });
  const edges = useQuery(api.edges.getEdges, { boardId });

  if (!nodes || !edges) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <p>Loading board...</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative">
      <Toolbar boardId={boardId} />
      <BoardCanvas initialNodes={nodes} initialEdges={edges} />
    </div>
  );
}
