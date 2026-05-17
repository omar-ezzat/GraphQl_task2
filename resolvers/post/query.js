import Post    from "../../models/Post.js";
import Comment from "../../models/Comment.js";

export const postQuery = {
  getAllPosts: () => Post.find(),

  getPostById: (_, { id }) => Post.findById(id),

  getPostsByUser: (_, { userId }) => Post.find({ userId }),

  getPostByComment: async (_, { commentId }) => {
    const comment = await Comment.findById(commentId);
    if (!comment) throw new Error(`Comment with id ${commentId} not found.`);
    return Post.findById(comment.postId);
  },
};