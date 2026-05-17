import Comment from "../../models/Comment.js";

export const commentQuery = {
  getAllComments: () => Comment.find(),

  getCommentById: (_, { id }) => Comment.findById(id),

  getCommentsByPost: (_, { postId }) => Comment.find({ postId }),
};