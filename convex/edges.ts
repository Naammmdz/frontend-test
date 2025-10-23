import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const createEdge = mutation({
  args: {
    boardId: v.id("boards"),
    source: v.id("nodes"),
    target: v.id("nodes"),
    animated: v.boolean(),
  },
  handler: async (ctx, args) => {
    const edgeId = await ctx.db.insert("edges", args);
    return edgeId;
  },
});

export const getEdges = query({
  args: { boardId: v.id("boards") },
  handler: async (ctx, args) => {
    const edges = await ctx.db
      .query("edges")
      .withIndex("by_board", (q) => q.eq("boardId", args.boardId))
      .collect();
    return edges;
  },
});
