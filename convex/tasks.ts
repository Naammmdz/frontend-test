import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const createTask = mutation({
  args: {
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
    docId: v.optional(v.id("docs")),
    nodeId: v.optional(v.id("nodes")),
  },
  handler: async (ctx, args) => {
    const taskId = await ctx.db.insert("tasks", args);
    return taskId;
  },
});

export const getAllTasks = query({
  handler: async (ctx) => {
    const tasks = await ctx.db.query("tasks").collect();
    return tasks;
  },
});

export const getTasksByDoc = query({
  args: { docId: v.id("docs") },
  handler: async (ctx, args) => {
    const tasks = await ctx.db
      .query("tasks")
      .withIndex("by_doc", (q) => q.eq("docId", args.docId))
      .collect();
    return tasks;
  },
});

export const updateTaskStatus = mutation({
  args: {
    id: v.id("tasks"),
    status: v.union(
      v.literal("todo"),
      v.literal("inProgress"),
      v.literal("done")
    ),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { status: args.status });
  },
});
