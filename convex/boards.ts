import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const createBoard = mutation({
  args: { name: v.string(), userId: v.string() },
  handler: async (ctx, args) => {
    const boardId = await ctx.db.insert("boards", {
      name: args.name,
      userId: args.userId,
    });
    return boardId;
  },
});

export const getBoards = query({
  args: { userId: v.string() },
  handler: async (ctx, args) => {
    const boards = await ctx.db
      .query("boards")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();
    return boards;
  },
});
