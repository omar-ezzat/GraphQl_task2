import User    from "./models/user.js";
import Post    from "./models/post.js";
import Comment from "./models/comment.js";

import { userQuery }    from "./resolvers/user/query.js";
import { userMutation } from "./resolvers/user/mutation.js";

import { postQuery }    from "./resolvers/post/query.js";
import { postMutation } from "./resolvers/post/mutation.js";

import { commentQuery }    from "./resolvers/comment/query.js";
import { commentMutation } from "./resolvers/comment/mutation.js";

export const resolvers = {

  Query: {
    ...userQuery,
    ...postQuery,
    ...commentQuery,
  },

  Mutation: {
    ...userMutation,
    ...postMutation,
    ...commentMutation,
  },


  User: {
    id:    (parent) => parent._id,
    posts: (parent) => Post.find({ userId: parent._id }),
  },

  Post: {
    id:       (parent) => parent._id,
    user:     (parent) => User.findById(parent.userId),
    comments: (parent) => Comment.find({ postId: parent._id }),
  },

  Comment: {
    id:   (parent) => parent._id,
    user: (parent) => User.findById(parent.userId),
    post: (parent) => Post.findById(parent.postId),
  },
};