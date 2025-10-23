import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { Id } from "./_generated/dataModel";

export const createNode = mutation({
  args: {
    boardId: v.id("boards"),
    type: v.union(
      v.literal("idea"),
      v.literal("note"),
      v.literal("task"),
      v.literal("aiSuggestion")
    ),
    label: v.string(),
    position: v.object({ x: v.number(), y: v.number() }),
    color: v.string(),
  },
  handler: async (ctx, args) => {
    const nodeId = await ctx.db.insert("nodes", args);
    return nodeId;
  },
});

export const getNodes = query({
  args: { boardId: v.id("boards") },
  handler: async (ctx, args) => {
    const nodes = await ctx.db
      .query("nodes")
      .withIndex("by_board", (q) => q.eq("boardId", args.boardId))
      .collect();
    return nodes;
  },
});

export const updateNodePosition = mutation({
    args: { id: v.id("nodes"), position: v.object({ x: v.number(), y: v.number() }) },
    handler: async (ctx, args) => {
        const { id, position } = args;
        await ctx.db.patch(id, { position });
    },
});

export const updateNodeDoc = mutation({
  args: { nodeId: v.id("nodes"), docId: v.id("docs") },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.nodeId, { docId: args.docId });
  }
});
