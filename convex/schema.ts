// convex/schema.ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // 🧩 Boards
  boards: defineTable({
    name: v.string(),
    userId: v.string(), // Assuming user auth
  }).index("by_user", ["userId"]),

  // 🧩 Nodes (on a board)
  nodes: defineTable({
    boardId: v.id("boards"),
    type: v.union(
      v.literal("idea"),
      v.literal("note"),
      v.literal("task"),
      v.literal("aiSuggestion")
    ),
    label: v.string(),
    position: v.object({ x: v.number(), y: v.number() }),
    color: v.string(), // e.g., "blue", "purple"
    docId: v.optional(v.id("docs")), // Link to a doc
  }).index("by_board", ["boardId"]),

  // 🧩 Edges (on a board)
  edges: defineTable({
    boardId: v.id("boards"),
    source: v.id("nodes"),
    target: v.id("nodes"),
    animated: v.boolean(),
  }).index("by_board", ["boardId"]),

  // 📄 Docs
  docs: defineTable({
    title: v.string(),
    content: v.string(), // Stored as Markdown
    nodeId: v.optional(v.id("nodes")), // Link back to a node
  }).index("by_node", ["nodeId"]),

  // ✅ Tasks
  tasks: defineTable({
    title: v.string(),
    status: v.union(
      v.literal("todo"),
      v.literal("inProgress"),
      v.literal("done")
    ),
    priority: v.optional(
      v.union(v.literal("low"), v.literal("medium"), v.literal("high"))
    ),
    dueDate: v.optional(v.string()),
    tags: v.optional(v.array(v.string())),
    docId: v.optional(v.id("docs")), // Task linked from a doc
    nodeId: v.optional(v.id("nodes")), // Task linked from a node
  }).index("by_doc", ["docId"])
  .index("by_node", ["nodeId"]),
});
