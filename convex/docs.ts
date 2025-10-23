import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const createDoc = mutation({
  args: {
    title: v.string(),
    content: v.string(),
    nodeId: v.optional(v.id("nodes")),
  },
  handler: async (ctx, args) => {
    const docId = await ctx.db.insert("docs", args);
    return docId;
  },
});

export const getDoc = query({
  args: { id: v.id("docs") },
  handler: async (ctx, args) => {
    const doc = await ctx.db.get(args.id);
    return doc;
  },
});

export const updateDocContent = mutation({
  args: { id: v.id("docs"), content: v.string() },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { content: args.content });
  },
});
