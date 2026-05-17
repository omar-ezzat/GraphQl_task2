import Post    from "../../models/Post.js";
import Comment from "../../models/Comment.js";
import { GraphQLError } from "graphql"; // ← add this

export const postMutation = {
  addPost: (_, { input }, context) => {
    // ← this check is missing, add it!
    if (!context.user || !context.user.id) {
      throw new GraphQLError("You must be logged in", {
        extensions: { http: { status: 401 } },
      });
    }

    return Post.create({
      ...input,
      userId: context.user.id,
    });
  },

  updatePost: (_, { id, input }) =>
    Post.findByIdAndUpdate(id, input, { new: true }),

  deletePost: async (_, { id }) => {
    await Comment.deleteMany({ postId: id });
    await Post.findByIdAndDelete(id);
    return `Post ${id} deleted successfully.`;
  },
};