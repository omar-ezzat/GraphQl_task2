import userModel from "../../models/User.js";
import Post      from "../../models/Post.js";

export const userQuery = {

  getAllUsers: () => userModel.find(),

  getUserById: (_, { id }) => userModel.findById(id),

  getUserByPost: async (_, { postId }) => {
    const post = await Post.findById(postId);
    if (!post) throw new Error(`Post with id ${postId} not found.`);
    return userModel.findById(post.userId);
  },
};