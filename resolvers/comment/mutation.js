import Comment from "../../models/Comment.js";

export const commentMutation = {
  addComment: (_, { input }) => Comment.create(input),

  updateComment: (_, { id, input }) =>
    Comment.findByIdAndUpdate(id, input, { new: true }),

  deleteComment: async (_, { id }) => {
    await Comment.findByIdAndDelete(id);
    return `Comment ${id} deleted successfully.`;
  },
};