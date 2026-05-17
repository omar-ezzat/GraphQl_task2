import "dotenv/config";
import { ApolloServer }          from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { typeDefs }              from "./schema.js";
import { resolvers }             from "./Resolvers .js";
import connectDB                 from "./db.connection.js";
import { checkAuth }             from "./auth.js";

await connectDB();

const server = new ApolloServer({
  typeDefs,
  resolvers,
  formatError: (err) => {
    return err.message;
  }
});

const { url } = await startStandaloneServer(server, {
  listen: { port: 4001 },
  context: async ({ req, res }) => {
    let user = await checkAuth(req);
    return { user, res, req }; // ← added req
  },
});

console.log(`🚀 Server ready at: ${url}`);