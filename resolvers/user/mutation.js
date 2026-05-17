import userModel  from "../../models/User.js";
import Post       from "../../models/Post.js";
import Comment    from "../../models/Comment.js";
import bcrypt     from "bcrypt";
import jwt        from "jsonwebtoken";
import { GraphQLError } from "graphql";

export const userMutation = {

  register: async (_, args) => {
    console.log("args", args);
    return await userModel.create(args.user);
  },

  login: async (_, { user: { email, password } }, { res }) => {
    if (!email || !password) {
      throw new GraphQLError("Plz Provide Email and password", {
        extensions: { http: { status: 400 } },
      });
    }

    let user = await userModel.findOne({ email });
    if (!user) {
      throw new GraphQLError("Invalid Email or password", {
        extensions: { http: { status: 401 } },
      });
    }

    let isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      throw new GraphQLError("Invalid Email or password", {
        extensions: { http: { status: 401 } },
      });
    }

    let token = jwt.sign(
      { id: user._id, name: user.name },
      process.env.SECRET
    );
    res.setHeader("Set-Cookie", `token=${token}`);
    return token;
  },

  updateUser: (_, { id, input }) =>
    userModel.findByIdAndUpdate(id, input, { new: true }),

  deleteUser: async (_, { id }) => {
    const posts = await Post.find({ userId: id });
    for (const post of posts) {
      await Comment.deleteMany({ postId: post._id });
    }
    await Post.deleteMany({ userId: id });
    await userModel.findByIdAndDelete(id);
    return `User ${id} deleted successfully.`;
  },
};