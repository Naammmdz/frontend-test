import { Button } from "@/components/ui/button";
import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { Id } from "../../../convex/_generated/dataModel";
import { Lightbulb, StickyNote } from "lucide-react";

interface ToolbarProps {
  boardId: Id<"boards">;
}

export function Toolbar({ boardId }: ToolbarProps) {
  const createNode = useMutation(api.nodes.createNode);

  const handleAddIdeaNode = () => {
    createNode({
      boardId,
      type: "idea",
      label: "New Idea",
      position: { x: 200, y: 200 },
      color: "yellow",
    });
  };

  const handleAddNoteNode = () => {
    createNode({
      boardId,
      type: "note",
      label: "New Note",
      position: { x: 250, y: 250 },
      color: "blue",
    });
  };

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 bg-white shadow-lg rounded-2xl p-2 flex space-x-2">
      <Button variant="ghost" size="icon" onClick={handleAddIdeaNode}>
        <Lightbulb className="h-5 w-5" />
      </Button>
      <Button variant="ghost" size="icon" onClick={handleAddNoteNode}>
        <StickyNote className="h-5 w-5" />
      </Button>
    </div>
  );
}
