export const typeDefs = `#graphql

  type User {
    id: ID!
    name: String!
    email: String!
    posts: [Post!]!
  }

  type Post {
    id: ID!
    title: String!
    content: String!
    user: User!
    comments: [Comment!]!
  }

  type Comment {
    id: ID!
    content: String!
    react: Boolean!
    user: User!
    post: Post!
  }

  input UserInput {
    name: String!
    email: String!
    password: String!
  }

  input LoginInput {
    email: String!
    password: String!
  }

  input PostInput {
    title: String!
    content: String!
   
  }

  input CommentInput {
    content: String!
    react: Boolean!
    postId: ID!
  
  }

  input UpdateUserInput {
    name: String
    email: String
  }

  input UpdatePostInput {
    title: String
    content: String
  }

  input UpdateCommentInput {
    content: String
    react: Boolean
  }

  type Query {
    getAllUsers: [User!]!
    getAllPosts: [Post!]!
    getAllComments: [Comment!]!
    getUserById(id: ID!): User
    getPostById(id: ID!): Post
    getCommentById(id: ID!): Comment
    getPostsByUser(userId: ID!): [Post!]!
    getUserByPost(postId: ID!): User
    getCommentsByPost(postId: ID!): [Comment!]!
    getPostByComment(commentId: ID!): Post
  }

  type Mutation {
    # Auth
    register(user: UserInput!): User!
    login(user: LoginInput!): String!

    # User
    updateUser(id: ID!, input: UpdateUserInput!): User!
    deleteUser(id: ID!): String!

    # Post
    addPost(input: PostInput!): Post!
    updatePost(id: ID!, input: UpdatePostInput!): Post!
    deletePost(id: ID!): String!

    # Comment
    addComment(input: CommentInput!): Comment!
    updateComment(id: ID!, input: UpdateCommentInput!): Comment!
    deleteComment(id: ID!): String!
  }
`;